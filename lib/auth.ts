import crypto from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { emailIdentity } from "@/lib/admin-email-code";
import { getApprovedOtpEmails, isAdminOtpEnabled, isAdminOtpOnly } from "@/lib/admin-email-code-server";

const SESSION_COOKIE = "bf_admin_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;
const ENV_ADMIN_ID = "env-admin";

function getEnvAdminCredentials() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  return email && password ? { email, password } : null;
}

function isEnvAdminLogin(email: string, password: string) {
  const envCredentials = getEnvAdminCredentials();
  if (!envCredentials) return false;

  return (
    email === envCredentials.email &&
    password === envCredentials.password
  );
}

export function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET || process.env.NEXTAUTH_SECRET;
  if (!secret || secret.length < 32 || secret === "dev-secret-change-me" || secret === "preview-only-admin-session-secret") return null;
  return secret;
}

function sign(payload: string) {
  const secret = getSecret();
  if (!secret) throw new Error("Admin session signing is not configured.");
  return crypto.createHmac("sha256", secret).update(payload).digest("hex");
}

function encodeSession(userId: string, maxAge: number) {
  const exp = Math.floor(Date.now() / 1000) + maxAge;
  const payload = `${userId}.${exp}`;
  const signature = sign(payload);
  return `${payload}.${signature}`;
}

function decodeSession(token: string): { userId: string; exp: number } | null {
  if (!getSecret()) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [userId, expRaw, signature] = parts;
  if (!userId || !expRaw || !signature) return null;
  const payload = `${userId}.${expRaw}`;
  const expectedSig = sign(payload);
  if (!/^[a-f0-9]{64}$/.test(signature)) return null;
  if (!crypto.timingSafeEqual(Buffer.from(expectedSig, "hex"), Buffer.from(signature, "hex"))) return null;
  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return null;
  return { userId, exp };
}

export async function setAdminSession(userId: string) {
  const maxAge = userId.startsWith("otp-") ? 60 * 60 * 12 : SESSION_MAX_AGE;
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, encodeSession(userId, maxAge), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge,
    path: "/",
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getAdminUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const parsed = decodeSession(token);
  if (!parsed) return null;

  if (parsed.userId.startsWith("otp-")) {
    if (!isAdminOtpEnabled()) return null;
    const email = getApprovedOtpEmails().find(value => emailIdentity(value) === parsed.userId);
    return email ? { id: parsed.userId, email, name: email } : null;
  }
  if (isAdminOtpOnly()) return null;

  if (parsed.userId === ENV_ADMIN_ID) {
    const envCredentials = getEnvAdminCredentials();
    if (!envCredentials) return null;

    return {
      id: ENV_ADMIN_ID,
      email: envCredentials.email,
      name: "Website Updates Admin",
    };
  }

  return prisma.user.findUnique({
    where: { id: parsed.userId },
    select: { id: true, email: true, name: true },
  });
}

export async function requireAdmin() {
  const user = await getAdminUser();
  if (!user) {
    redirect("/admin/login");
  }
  return user;
}

export async function loginAdmin(email: string, password: string) {
  if (!getSecret()) return null;
  if (isAdminOtpOnly()) return null;
  if (isEnvAdminLogin(email, password)) {
    await setAdminSession(ENV_ADMIN_ID);
    return {
      id: ENV_ADMIN_ID,
      email,
      name: "Website Updates Admin",
    };
  }

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return null;

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return null;

    await setAdminSession(user.id);
    return user;
  } catch (error) {
    console.error("[auth] Admin login failed.", error);
    return null;
  }
}
