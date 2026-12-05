"use server";

import { redirect } from "next/navigation";
import { getSecret, setAdminSession } from "@/lib/auth";
import { getAdminEmailCodeService } from "@/lib/admin-email-code-server";

const requestMessage = "If your email has access, a sign-in code will arrive shortly. Check your inbox and spam folder.";
const verifyMessage = "Unable to sign in with that code. Check the code or request a new one.";

export async function requestAdminEmailCode(_: unknown, formData: FormData) {
  const email = String(formData.get("email") || "").trim().slice(0, 254);
  try {
    if (getSecret()) await getAdminEmailCodeService()?.request(email);
  } catch {
    // Never log submitted email, code, provider response or database credentials.
    console.error("[admin] Email code request unavailable.");
  }
  return { email, message: requestMessage };
}

export async function verifyAdminEmailCode(_: unknown, formData: FormData) {
  const email = String(formData.get("email") || "").trim().slice(0, 254);
  const code = String(formData.get("code") || "").trim();
  try {
    if (getSecret()) {
      const identity = await getAdminEmailCodeService()?.verify(email, code);
      if (identity) await setAdminSession(identity);
      else return { message: verifyMessage };
    } else return { message: verifyMessage };
  } catch {
    console.error("[admin] Email code verification unavailable.");
    return { message: verifyMessage };
  }
  redirect("/admin");
}
