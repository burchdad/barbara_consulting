import { AdminLoginForm } from "./login-form";
import { AdminEmailCodeForm } from "./email-code-form";
import { isAdminOtpEnabled, isAdminOtpOnly } from "@/lib/admin-email-code-server";
import { getSecret } from "@/lib/auth";

type AdminLoginPageProps = {
  searchParams?: Promise<{
    mode?: string;
  }>;
};

export default async function AdminLoginPage({ searchParams }: AdminLoginPageProps) {
  const params = await searchParams;
  const isWebsiteUpdates = params?.mode === "updates";

  const enabled = isAdminOtpEnabled() && !!getSecret();
  if (isAdminOtpOnly() && !enabled) {
    return <main className="flex min-h-screen items-center justify-center bg-[#050505] p-4 text-white">Website dashboard sign-in is temporarily unavailable. Please contact your site administrator.</main>;
  }
  if (enabled && (params?.mode !== "password" || isAdminOtpOnly())) {
    return <AdminEmailCodeForm passwordFallback={!isAdminOtpOnly()} />;
  }
  return <AdminLoginForm isWebsiteUpdates={isWebsiteUpdates} />;
}
