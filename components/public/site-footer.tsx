import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { getGlobalSettings } from "@/lib/site-data";
import { siteConfig } from "@/lib/config/site";

const groups = [
  { heading: "Company", links: [["About Us","/about"],["Partnerships","/partnerships"],["News","/news"],["Careers","/careers"],["Contact","/contact"]] },
  { heading: "Procurement", links: [["What We Do","/services"],["Contract Vehicles","/contracts"],["NASA SEWP VI","/sewp-vi"],["Case Studies","/case-studies"],["Podcasts & Webinars","/podcasts-webinars"]] },
];

export async function SiteFooter() {
  const settings = await getGlobalSettings();
  const address = settings?.address || siteConfig.contact.address;
  const email = settings?.email || siteConfig.contact.email;
  const phone = settings?.phone || siteConfig.contact.phone;
  const pdf = settings?.capabilityStatementUrl || siteConfig.media.capabilityStatementUrl;
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-700">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div><Link href="/" aria-label="Gray Matters Technology Services home"><Logo companyName="Gray Matters Technology Services" className="w-56 max-w-full" /></Link><p className="mt-4 max-w-sm text-sm leading-6">Federal IT modernization, AI strategy, secure mission technology and practical delivery.</p><p className="mt-3 text-sm leading-6">{address}</p><a href={`mailto:${email}`} className="mt-2 block break-words text-sm font-semibold text-teal-800 hover:underline">{email}</a><a href={`tel:${phone.replace(/[^\d+]/g,"")}`} className="mt-1 block text-sm font-semibold text-teal-800 hover:underline">{phone}</a></div>
        {groups.map(group => <nav key={group.heading} aria-label={group.heading} className="space-y-3"><h2 className="font-sans text-sm font-bold tracking-normal text-slate-900">{group.heading}</h2>{group.links.map(([label,href]) => <Link key={href} href={href} className="block text-sm hover:text-teal-800 hover:underline">{label}</Link>)}</nav>)}
        <nav aria-label="Resources" className="space-y-3"><h2 className="font-sans text-sm font-bold tracking-normal text-slate-900">Resources</h2><a href={pdf} download className="block text-sm hover:text-teal-800 hover:underline">Capability statement PDF</a><Link href="/privacy" className="block text-sm hover:underline">Privacy policy</Link><a href={settings?.linkedInUrl || siteConfig.social.linkedin} rel="noreferrer" target="_blank" className="block text-sm hover:underline">LinkedIn</a><a href="https://graymatterstechnology.tsheets.com" className="block text-sm hover:underline">Employee timesheets</a><Link href="/admin/login" className="block text-sm hover:underline">Team login</Link></nav>
      </div>
      <div className="border-t border-slate-200"><div className="mx-auto max-w-7xl px-5 py-4 text-xs text-slate-600 lg:px-8">© {new Date().getFullYear()} Gray Matters Technology Services. All rights reserved.</div></div>
    </footer>
  );
}
