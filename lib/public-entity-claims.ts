// Entity-specific claims verified against GSA eLibrary, as of December 2, 2026.
export const gmtsContractHolder = "GRAY MATTERS TECHNOLOGY SERVICE, LLC (DBA Gray Matters Technology Services LLC)";
export const gmtsUei = "DRJDASA3SJJ3";
export const gmtsDesignations = [
  "SBA-certified WOSB",
  "SBA-certified EDWOSB",
  "Veteran-owned small business",
  "SBA-certified small disadvantaged business",
];
export const capabilityStatementNotice = "Review verified GMTS contract information or contact the procurement team to confirm scope, current ordering eligibility and applicable prime or subcontract role.";
export const billPrattTitle = "Gov-IT Works, Former Director, Enterprise Technology Governance, DHS";
export function normalizePublicPartnershipContact<T extends {name: string; organization: string}>(contact: T): T {
  return contact.name.trim().toLowerCase() === "bill pratt" ? { ...contact, organization: billPrattTitle } : contact;
}
