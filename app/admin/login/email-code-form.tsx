"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestAdminEmailCode, verifyAdminEmailCode } from "@/lib/admin-email-code-actions";

const inputClass = "w-full rounded-md border border-white/15 bg-black px-3 py-2 text-sm text-white";
const buttonClass = "w-full rounded-md bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500 disabled:opacity-70";

export function AdminEmailCodeForm({ passwordFallback }: { passwordFallback: boolean }) {
  const [requested, request, requesting] = useActionState(requestAdminEmailCode, { email: "", message: "" });
  const [verified, verify, verifying] = useActionState(verifyAdminEmailCode, { message: "" });
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050505] px-4">
      <section className="w-full max-w-md space-y-5 rounded-xl border border-cyan-200/20 bg-black/50 p-6">
        <h1 className="text-3xl font-black uppercase text-white">Website Updates</h1>
        <p className="text-sm text-zinc-400">Use your approved work email to receive a one-time sign-in code.</p>
        <form action={request} className="space-y-3">
          <label htmlFor="otp-email" className="block text-sm text-white">Work email</label>
          <input id="otp-email" name="email" type="email" autoComplete="email" required maxLength={254} defaultValue={requested.email} className={inputClass} />
          <button type="submit" disabled={requesting || verifying} className={buttonClass}>{requesting ? "Requesting..." : requested.message ? "Send a new code" : "Send me a code"}</button>
          {requested.message && <p role="status" className="text-sm text-zinc-300">{requested.message}</p>}
        </form>
        {requested.message && <form action={verify} className="space-y-3">
          <input type="hidden" name="email" value={requested.email} />
          <label htmlFor="otp-code" className="block text-sm text-white">Six-digit code</label>
          <input id="otp-code" name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" required maxLength={6} className={inputClass} />
          <button type="submit" disabled={requesting || verifying} className={buttonClass}>{verifying ? "Signing in..." : "Open update dashboard"}</button>
          {verified.message && <p role="status" className="text-sm text-red-400">{verified.message}</p>}
        </form>}
        {passwordFallback && <Link href="/admin/login?mode=password" className="block text-center text-xs text-zinc-400 hover:text-white">Existing administrator password sign-in</Link>}
      </section>
    </main>
  );
}
