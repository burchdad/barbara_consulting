// Entity-specific claims verified against GSA eLibrary, as of December 2, 2026.
export const gmtsContractHolder = "GRAY MATTERS TECHNOLOGY SERVICE, LLC (DBA Gray Matters Technology Services LLC)";
export const gmtsUei = "DRJDASA3SJJ3";
export const gmtsDesignations = [
  "SBA-certified WOSB",
  "SBA-certified EDWOSB",
];
// SageTech's identifiers are published on its own website. Its designations
// below were reported by the procurement team on December 3, 2026; they
// have not been independently verified against current SBA records.
export const sageTechUei = "XZPZCQAY8WD9";
export const sageTechCage = "8HTM5";
export const sageTechSbaProfile = "https://search.certifications.sba.gov/profile/XZPZCQAY8WD9/8HTM5";
export const sageTechReportedDesignations = ["WOSB", "VOSB", "SDVOSB"];
export const capabilityStatementNotice = "View contract vehicles and procurement contacts.";
export const billPrattTitle = "Former Director, Enterprise Technology Governance, DHS";
export function normalizePublicPartnershipContact<T extends {name: string; organization: string}>(contact: T): T {
  return contact.name.trim().toLowerCase() === "bill pratt" ? { ...contact, organization: billPrattTitle } : contact;
}
