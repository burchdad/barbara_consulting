import crypto from "node:crypto";

export const CODE_LIFETIME_MS = 10 * 60 * 1000;
export const SEND_COOLDOWN_MS = 60 * 1000;
export const SEND_WINDOW_MS = 15 * 60 * 1000;
export const MAX_SENDS = 3;
export const MAX_ATTEMPTS = 5;

export type EmailCodeRecord = {
  key: string;
  digest: string;
  nonce: string;
  expiresAt: Date;
  nextRequestAt: Date;
  windowStart: Date;
  requestCount: number;
  remainingAttempts: number;
  version: string;
};

export interface EmailCodeStore {
  read(key: string): Promise<EmailCodeRecord | null>;
  // compare-and-set; null version means create only if missing.
  write(record: EmailCodeRecord, previousVersion: string | null): Promise<boolean>;
}

export function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

export function approvedEmailList(value: string | undefined) {
  return [...new Set((value || "").split(",").map(normalizeEmail).filter(email =>
    email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ))];
}

export function emailIdentity(email: string) {
  return "otp-" + crypto.createHash("sha256").update(normalizeEmail(email)).digest("hex");
}

function codeDigest(secret: string, key: string, nonce: string, code: string) {
  return crypto.createHmac("sha256", secret).update(JSON.stringify([key, nonce, code])).digest("hex");
}

export function createEmailCodeService(options: {
  store: EmailCodeStore;
  approvedEmails: string[];
  secret: string;
  deliver: (email: string, code: string) => Promise<void>;
  now?: () => number;
}) {
  const now = options.now || Date.now;
  const approved = new Set(options.approvedEmails.map(normalizeEmail));
  return {
    async request(rawEmail: string): Promise<void> {
      const email = normalizeEmail(rawEmail);
      if (!approved.has(email) || options.secret.length < 32) return;
      const key = emailIdentity(email);
      const stamp = now();
      const previous = await options.store.read(key);
      const windowStart = previous && stamp - previous.windowStart.getTime() < SEND_WINDOW_MS
        ? previous.windowStart : new Date(stamp);
      const count = previous && windowStart === previous.windowStart ? previous.requestCount : 0;
      if (previous && previous.nextRequestAt.getTime() > stamp) return;
      if (count >= MAX_SENDS) return;
      const code = String(crypto.randomInt(0, 1_000_000)).padStart(6, "0");
      const nonce = crypto.randomUUID();
      const record: EmailCodeRecord = {
        key, nonce, digest: codeDigest(options.secret, key, nonce, code),
        expiresAt: new Date(stamp + CODE_LIFETIME_MS),
        nextRequestAt: new Date(stamp + SEND_COOLDOWN_MS),
        windowStart, requestCount: count + 1, remainingAttempts: MAX_ATTEMPTS,
        version: crypto.randomUUID(),
      };
      if (!await options.store.write(record, previous?.version ?? null)) return;
      try {
        await options.deliver(email, code);
      } catch {
        // Invalidate a failed delivery without resetting cooldown or send counters.
        await options.store.write({ ...record, remainingAttempts: 0, version: crypto.randomUUID() }, record.version);
        throw new Error("Sign-in email delivery unavailable.");
      }
    },

    async verify(rawEmail: string, code: string): Promise<string | null> {
      const email = normalizeEmail(rawEmail);
      if (!approved.has(email) || options.secret.length < 32 || !/^\d{6}$/.test(code)) return null;
      const key = emailIdentity(email);
      const previous = await options.store.read(key);
      if (!previous || previous.expiresAt.getTime() <= now() || previous.remainingAttempts <= 0) return null;
      const digest = codeDigest(options.secret, key, previous.nonce, code);
      const valid = /^[a-f0-9]{64}$/.test(previous.digest) &&
        crypto.timingSafeEqual(Buffer.from(previous.digest, "hex"), Buffer.from(digest, "hex"));
      const next = {
        ...previous,
        remainingAttempts: valid ? 0 : previous.remainingAttempts - 1,
        version: crypto.randomUUID(),
      };
      if (!await options.store.write(next, previous.version)) return null;
      return valid ? key : null;
    },
  };
}
