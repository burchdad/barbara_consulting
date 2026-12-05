import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { approvedEmailList, createEmailCodeService, type EmailCodeStore } from "@/lib/admin-email-code";

export function getApprovedOtpEmails() {
  return approvedEmailList(process.env.ADMIN_OTP_EMAILS);
}

export function isAdminOtpOnly() {
  return process.env.VERCEL_ENV !== "preview" && process.env.ADMIN_OTP_ONLY === "true";
}

export function isAdminOtpEnabled() {
  // Hosted previews must never send login email or touch shared database OTP state.
  return process.env.VERCEL_ENV !== "preview" &&
    process.env.ADMIN_OTP_ENABLED === "true" &&
    (process.env.ADMIN_OTP_SECRET?.length ?? 0) >= 32 &&
    !!process.env.ADMIN_OTP_RESEND_API_KEY &&
    !!process.env.ADMIN_OTP_FROM &&
    getApprovedOtpEmails().length > 0;
}

const store: EmailCodeStore = {
  read: key => prisma.adminEmailCode.findUnique({ where: { key } }),
  async write(record, previousVersion) {
    if (previousVersion === null) {
      try {
        await prisma.adminEmailCode.create({ data: record });
        return true;
      } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") return false;
        throw error;
      }
    }
    const { key, ...data } = record;
    return (await prisma.adminEmailCode.updateMany({ where: { key, version: previousVersion }, data })).count === 1;
  },
};

export function getAdminEmailCodeService() {
  if (!isAdminOtpEnabled()) return null;
  return createEmailCodeService({
    store,
    approvedEmails: getApprovedOtpEmails(),
    secret: process.env.ADMIN_OTP_SECRET!,
    async deliver(email, code) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + process.env.ADMIN_OTP_RESEND_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.ADMIN_OTP_FROM,
          to: [email],
          subject: "Your Gray Matters website dashboard sign-in code",
          text: "Your one-time sign-in code is " + code + ". It expires in 10 minutes. Use it only on www.graymatterstech.com/admin/login. If you did not request this code, ignore this message. Never share your code.",
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) throw new Error("Email provider rejected request.");
    },
  });
}
