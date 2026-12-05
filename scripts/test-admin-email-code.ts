import assert from "node:assert/strict";
import crypto from "node:crypto";
import { approvedEmailList, createEmailCodeService, emailIdentity, type EmailCodeRecord, type EmailCodeStore, CODE_LIFETIME_MS, SEND_COOLDOWN_MS, SEND_WINDOW_MS } from "../lib/admin-email-code";

async function main() {
  const records = new Map<string, EmailCodeRecord>();
  const sent: { email: string; code: string }[] = [];
  let time = Date.now();
  const store: EmailCodeStore = {
    async read(key) { return records.get(key) ?? null; },
    async write(row, previous) {
      if ((records.get(row.key)?.version ?? null) !== previous) return false;
      records.set(row.key, row); return true;
    },
  };
  const one = "editor-one@example.test", two = "editor-two@example.test";
  const approvedEmails = approvedEmailList("  EDITOR-ONE@example.test,editor-one@example.test,editor-two@example.test,not an email");
  assert.deepEqual(approvedEmails, [one, two]);
  const service = createEmailCodeService({
    store, approvedEmails, secret: crypto.randomBytes(32).toString("hex"),
    now: () => time, async deliver(email, code) { sent.push({ email, code }); },
  });
  await service.request("unapproved@example.test");
  assert.equal(sent.length, 0);
  await service.request(" EDITOR-ONE@example.test ");
  assert.equal(sent.length, 1);
  assert.equal(sent[0].email, one);
  assert.match(sent[0].code, /^\d{6}$/);
  assert.notEqual(records.get(emailIdentity(one))?.digest, sent[0].code);
  assert.equal(await service.verify(one, sent[0].code), emailIdentity(one));
  assert.equal(records.get(emailIdentity(one))?.remainingAttempts, 0);
  // Contract checks using the fake delivery adapter and synthetic clock.
  assert.equal(await service.verify(one, sent[0].code), null);
  await service.request(one);
  assert.equal(sent.length, 1);
  await service.request(two);
  assert.equal(sent.length, 2);
  assert.equal(await service.verify(two, sent[1].code), emailIdentity(two));
  time += SEND_COOLDOWN_MS;
  await service.request(one);
  time += SEND_COOLDOWN_MS;
  await service.request(one);
  time += SEND_COOLDOWN_MS;
  await service.request(one);
  assert.equal(sent.filter(item => item.email === one).length, 3);
  time += CODE_LIFETIME_MS;
  assert.equal(await service.verify(one, sent[3].code), null);
  time += SEND_WINDOW_MS;
  await service.request(one);
  assert.equal(sent.filter(item => item.email === one).length, 4);
  assert.equal(await service.verify(one, sent.at(-1)!.code), emailIdentity(one));
  console.log("PASS: named email code delivery, normal sign-in, independent editor identities, bounded issuance, expiry and single-use contracts");
}
main().catch(error => { console.error(error); process.exitCode = 1; });
