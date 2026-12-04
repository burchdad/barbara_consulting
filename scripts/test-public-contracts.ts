import { normalizePublicPartnershipContact, billPrattTitle, gmtsDesignations } from "../lib/public-entity-claims";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { getPublicContractStatus, isSewpViContract, normalizePublicContract, normalizePublicContracts, getGsaVerification } from "../lib/public-contracts";
import sewp from "../lib/content/sewp.json";

const legacy = {
  name: "NASA SEWP VI", contractNumber: "80TECH26DXXX", agency: "GSA",
  period: "Active", beginDate: new Date("2026-01-01"), expirationDate: new Date("2036-01-01"),
  summary: "Category C", id: "existing-record",
};
const normalized = normalizePublicContract(legacy);
assert.equal(normalized.contractNumber, sewp.contractNumber);
assert.equal(normalized.agency, "NASA");
assert.equal(normalized.id, legacy.id);
assert.equal(normalized.summary, legacy.summary);
assert.equal(legacy.agency, "GSA", "must not mutate the database object");
assert.match(getPublicContractStatus(normalized), /Confirm current ordering availability/);
assert.equal(getPublicContractStatus(normalized, new Date("2040-01-01")), getPublicContractStatus(normalized));
const other = { ...legacy, name: "GSA MAS Schedule", contractNumber: "GS-35F-290CA" };
assert.equal(normalizePublicContract(other).contractNumber, "GS-35F-290CA");
const unrelated = { ...legacy, name: "Other", contractNumber: "other" };
assert.equal(normalizePublicContract(unrelated), unrelated);
assert.equal(getPublicContractStatus(other, new Date("2026-11-02")), "Active");
assert.equal(isSewpViContract({ name: "NASA SEWP V", contractNumber: "unrelated" }), false);
assert.equal(isSewpViContract({ name: " SEWP VI ", contractNumber: "" }), true);
const homepage = readFileSync("app/(public)/page.tsx", "utf8");
assert.doesNotMatch(homepage, /84%|-32%/);
assert.match(homepage, /siteConfig.hero.headline/);
assert.match(readFileSync("lib/config/site.ts", "utf8"), /Technology that serves the mission/);
assert.match(homepage, /What we do/);
console.log("Public contract and homepage content regression checks passed.");
const siteData = readFileSync("lib/site-data.ts", "utf8");
assert.equal((siteData.match(/contracts: normalizePublicContracts\(publicGmtsRows\(contracts\)\)/g) ?? []).length, 2);
const contractsPage = readFileSync("app/(public)/contracts/page.tsx", "utf8");
assert.match(contractsPage, /getPublicContractStatus\(c\)/);
assert.doesNotMatch(contractsPage, /\{getContractStatus\(contract\)\}/);

const records = [
  { ...legacy, id: "mas-old", name: "GSA MAS", contractNumber: "GSF290CA", programManager: "Alexis Muse" },
  { ...legacy, id: "mas-correct", name: "GSA MAS Schedule", contractNumber: "GS-35F-290CA", programManager: "Barbara A. Gray" },
  { ...legacy, id: "oasis-old", name: "GSA Oasis Plus 8a", contractNumber: "47QRCA23R0002", programManager: "Barbara Gray" },
  { ...legacy, id: "other", name: "FAA eFAST BPA", contractNumber: "693KA9-22-A-00152", programManager: "Other" },
];
const deduped = normalizePublicContracts(records);
assert.deepEqual(deduped.map(c => c.contractNumber), ["GS-35F-290CA", "47QRCA25DA249", "693KA9-22-A-00152"]);
assert.equal(deduped[0].programManager, "Alexis Muse");
assert.equal(records[1].programManager, "Barbara A. Gray");
assert.equal(records[2].contractNumber, "47QRCA23R0002");
assert.match(getGsaVerification(deduped[1])!.url, /47QRCA25DA249/);
assert.match(getGsaVerification(deduped[0])!.holder, /GRAY MATTERS TECHNOLOGY SERVICE/);
assert.equal(getGsaVerification(deduped[2]), undefined);
assert.equal(getPublicContractStatus(deduped[0], new Date("2031-01-01")), "Confirm current option status in GSA eLibrary");

const bill = { name: "Bill Pratt", organization: "Gov-IT Works, former CTO DHS", id: "real-bill" };
assert.equal(normalizePublicPartnershipContact(bill).organization, billPrattTitle);
assert.equal(bill.organization, "Gov-IT Works, former CTO DHS");
const adviser = { name: "Someone", organization: "Unrelated title" };
assert.equal(normalizePublicPartnershipContact(adviser), adviser);
assert.ok(gmtsDesignations.includes("SBA-certified WOSB"));
assert.ok(!gmtsDesignations.some(x => /SDVOSB/.test(x)));
console.log("Verified entity, GSA correction and duplicate regression checks passed.");
