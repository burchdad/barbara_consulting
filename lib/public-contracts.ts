import sewp from "./content/sewp.json";
import { getContractStatus } from "./contract-period";
import { gmtsContractHolder } from "./public-entity-claims";

type PublicContract = {
  name: string;
  contractNumber: string;
  agency: string;
  period: string;
  beginDate?: Date | null;
  expirationDate?: Date | null;
  summary?: string;
};

export function isSewpViContract(contract: Pick<PublicContract, "name" | "contractNumber">) {
  return /^(?:NASA\s+)?SEWP\s+VI$/i.test(contract.name.trim()) ||
    contract.contractNumber === sewp.contractNumber ||
    contract.contractNumber === "80TECH26DXXX";
}

const gsaBase = "https://www.gsaelibrary.gsa.gov/ElibMain/contractorInfo.do";
const officialGsaContracts = {
  mas: {
    name: "GSA Multiple Award Schedule (MAS)",
    contractNumber: "GS-35F-290CA",
    optionEnd: "2030-04-13",
    summary: "GMTS holds this GSA Multiple Award Schedule. Listed SINs: 54151S and OLM. Current option ends April 13, 2030; ultimate contract end April 13, 2035.",
  },
  oasis: {
    name: "GSA OASIS+ 8(a)",
    contractNumber: "47QRCA25DA249",
    optionEnd: "2030-04-15",
    summary: "GMTS holds this GSA OASIS+ 8(a) contract. The current option ends April 15, 2030. Confirm scope and ordering eligibility for the specific requirement.",
  },
};

function verifiedGsaKey(contract: Pick<PublicContract, "contractNumber">): keyof typeof officialGsaContracts | undefined {
  const number = contract.contractNumber.trim().toUpperCase().replace(/[-\s]/g, "");
  if (number === "GS35F290CA" || number === "GSF290CA") return "mas";
  if (number === "47QRCA23R0002" || number === "47QRCA25DA249") return "oasis";
}
export function getGsaVerification(contract: PublicContract) {
  const key = verifiedGsaKey(contract);
  if (!key) return undefined;
  const { contractNumber, optionEnd } = officialGsaContracts[key];
  return {
    holder: gmtsContractHolder,
    optionEnd,
    url: `${gsaBase}?contractNumber=${contractNumber}&contractorName=GRAY+MATTERS+TECHNOLOGY+SERVICE%2C+LLC&executeQuery=YES`,
  };
}

// Public pages share the reviewed SEWP record with /sewp-vi. This also corrects
// existing database-backed records without mutating admin content or other vehicles.
export function normalizePublicContract<T extends PublicContract>(contract: T): T {
  if (isSewpViContract(contract)) return { ...contract, contractNumber: sewp.contractNumber, agency: "NASA" };
  const key = verifiedGsaKey(contract);
  if (!key) return contract;
  const { name, contractNumber, optionEnd, summary } = officialGsaContracts[key];
  return { ...contract, name, contractNumber, agency: "GSA", period: "Active", beginDate: null, expirationDate: new Date(`${optionEnd}T00:00:00Z`), summary };
}

// Consolidate only the known duplicated MAS/OASIS record identifiers, not
// unrelated awards or different entities. Contacts are handled separately.
export function normalizePublicContracts<T extends PublicContract>(contracts: T[]): T[] {
  const seen = new Set<string>();
  return contracts.flatMap((record) => {
    const key = verifiedGsaKey(record);
    if (key && seen.has(key)) return [];
    if (key) seen.add(key);
    return [normalizePublicContract(record)];
  });
}

export function getPublicContractStatus(contract: PublicContract, now = new Date()) {
  // A contract award or date range alone does not establish ordering activation.
  if (isSewpViContract(contract)) return "Confirm current ordering availability with the SEWP VI team";
  const verification = getGsaVerification(contract);
  const status = getContractStatus(normalizePublicContract(contract), now);
  if (verification && status === "Expired") return "Confirm current option status in GSA eLibrary";
  return status;
}
