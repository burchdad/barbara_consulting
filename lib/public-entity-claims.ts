// Entity-specific claims verified against GSA eLibrary, as of December 2, 2026.
export const gmtsContractHolder = "GRAY MATTERS TECHNOLOGY SERVICE, LLC (DBA Gray Matters Technology Services LLC)";
export const gmtsUei = "DRJDASA3SJJ3";
export const gmtsDesignations = [
  "SBA-certified WOSB",
  "SBA-certified EDWOSB",
  "Veteran-owned small business",
  "SBA-certified small disadvantaged business",
];
export const capabilityStatementNotice = "Entity-specific certifications, contract access and past-performance attribution in the joint statement are under review. See verified contract information or contact us to confirm the applicable entity and role.";
export const billPrattTitle = "Gov-IT Works, Former Director, Enterprise Technology Governance, DHS";
export function normalizePublicPartnershipContact<T extends {name: string; organization: string}>(contact: T): T {
  return contact.name.trim().toLowerCase() === "bill pratt" ? { ...contact, organization: billPrattTitle } : contact;
}
