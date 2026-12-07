import { SiteNav } from "@/components/public/site-nav";
import { SiteFooter } from "@/components/public/site-footer";
import { siteConfig } from "@/lib/config/site";

export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const brand = siteConfig.companyName;

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100">
      <SiteNav brand={brand} />
      {children}
      <SiteFooter />
    </div>
  );
}
