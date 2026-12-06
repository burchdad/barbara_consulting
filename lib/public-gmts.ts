import { siteConfig } from "./config/site";

const excluded = /sage[\s_-]*tech|sagetechllc\.com|XZPZCQAY8WD9|8HTM5|9711\s+Washingtonian|615433088|\bDUNS\b/i;

export function hasExcludedPublicContent(value: unknown): boolean {
  return excluded.test(typeof value === "string" ? value : JSON.stringify(value) ?? "");
}

function currentText(value: string | null | undefined, fallback: string) {
  return value && !hasExcludedPublicContent(value) ? value.replace(/Technology Servies/gi, "Technology Services") : fallback;
}

export function publicGmtsSettings<T extends { companyName: string; address: string | null; email: string | null; phone: string | null; linkedInUrl: string | null; footerStatement: string | null; heroEyebrow: string | null; heroHeadline: string | null; heroSubheadline: string | null; heroTrustBadge: string | null; capabilityStatementUrl: string }>(settings: T | null): T | null {
  if (!settings) return null;
  return {
    ...settings,
    companyName: siteConfig.companyName,
    address: currentText(settings.address, siteConfig.contact.address),
    email: currentText(settings.email, siteConfig.contact.email),
    phone: currentText(settings.phone, siteConfig.contact.phone),
    linkedInUrl: currentText(settings.linkedInUrl, siteConfig.social.linkedin),
    footerStatement: currentText(settings.footerStatement, siteConfig.footer.statement),
    heroEyebrow: currentText(settings.heroEyebrow, siteConfig.hero.eyebrow),
    heroHeadline: currentText(settings.heroHeadline, siteConfig.hero.headline),
    heroSubheadline: currentText(settings.heroSubheadline, siteConfig.hero.subtext),
    heroTrustBadge: currentText(settings.heroTrustBadge, siteConfig.hero.trustBadge),
    capabilityStatementUrl: siteConfig.media.capabilityStatementUrl,
  };
}

export function publicGmtsRows<T>(rows: T[]): T[] {
  return rows.filter(row => !hasExcludedPublicContent(row));
}

export function publicGmtsLeadership<T extends { name: string; title: string; photoUrl: string | null; fullBio: string | null; shortBio: string | null }>(rows: T[]): T[] {
  return publicGmtsRows(rows.map(row => {
    // Barbara confirmed Danielle's GMTS strategy role in the December 4 news brief.
    // Replace legacy partner affiliation; preserve existing publication status.
    if (row.name.trim().toLowerCase() === "danielle carr" && (hasExcludedPublicContent(row) || row.title === "CEO / Chief Strategy Officer")) {
      return { ...row, title: "Chief Strategy Officer", shortBio: "Chief Strategy Officer for Gray Matters Technology Services.", fullBio: "Danielle Carr serves as Chief Strategy Officer for Gray Matters Technology Services.", photoUrl: "/leadership/danielle-carr.svg" };
    }
    // Preserve Alexis Muse's confirmed GMTS contact/role; do not relabel any
    // other partner leadership as GMTS.
    if (row.name.trim().toLowerCase() === "alexis muse" && hasExcludedPublicContent(row.fullBio)) {
      return { ...row, fullBio: "Alexis Muse supports federal contract operations for Gray Matters Technology Services, helping align procurement, compliance, and delivery needs." };
    }
    return row;
  }));
}
