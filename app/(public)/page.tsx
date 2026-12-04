import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Cloud, Database, ShieldCheck, Workflow, Code2, Landmark, FileText, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { NewsTicker } from "@/components/public/news-ticker";
import { getPublishedNews } from "@/lib/news";
import { getPublishedData } from "@/lib/site-data";
import { getGsaVerification } from "@/lib/public-contracts";
import { siteConfig } from "@/lib/config/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };
const capabilities = [
  { title: "Federal IT modernization", body: "Modernize enterprise applications, integrate systems and support mission delivery.", icon: Code2 },
  { title: "Cybersecurity", body: "Strengthen cyber readiness, governance, risk management and secure operations.", icon: ShieldCheck },
  { title: "AI strategy & automation", body: "Assess readiness and put responsible AI to work in real operational workflows.", icon: Workflow },
  { title: "Cloud & infrastructure", body: "Support cloud modernization, migration, infrastructure and operations.", icon: Cloud },
  { title: "Data & analytics", body: "Enable reliable reporting, connected data and informed decisions.", icon: Database },
  { title: "Program & project management", body: "Align planning, execution, acquisition support and operational delivery.", icon: Building2 },
];

export default async function HomePage() {
  const [{settings, contracts}, news] = await Promise.all([getPublishedData(), getPublishedNews()]);
  const gsaContracts = contracts.filter(c => getGsaVerification(c));
  const capabilityPdf = settings?.capabilityStatementUrl || siteConfig.media.capabilityStatementUrl;
  return (
    <main id="main-content" tabIndex={-1} className="bg-white text-slate-900">
      <NewsTicker items={news} />
      <section className="border-b border-slate-200 bg-[#f3f7f8]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:grid-cols-[1.3fr_0.9fr] md:py-20 lg:px-8 lg:py-24">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-teal-800"><span className="h-px w-8 bg-teal-700" /> {settings?.heroEyebrow || siteConfig.hero.eyebrow}</p>
            <h1 className="mt-5 max-w-3xl font-sans text-4xl font-bold leading-[1.09] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">{settings?.heroHeadline || siteConfig.hero.headline}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">{settings?.heroSubheadline || siteConfig.hero.subtext}</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link href="/services" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-teal-800 px-5 py-3 text-sm font-bold text-white hover:bg-teal-900">Explore our services <ArrowRight size={17} aria-hidden="true" /></Link><Link href="/contracts" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-slate-400 bg-white px-5 py-3 text-sm font-bold text-slate-900 hover:border-teal-700 hover:text-teal-800">Contract vehicles <ArrowRight size={17} aria-hidden="true" /></Link></div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <Logo companyName="Gray Matters Technology Services" className="w-64 max-w-full" />
            <div className="mt-6 border-t border-slate-200 pt-6">
              <p className="flex items-center gap-2 text-sm font-bold text-teal-800"><MapPin size={17} aria-hidden="true" /> Where we operate</p><p className="mt-2 text-xl font-semibold text-slate-900">Bowie, Maryland</p><p className="mt-2 text-sm leading-6 text-slate-600">Supporting federal agencies, prime contractors and public-sector mission partners.</p>
              <Link href="/about" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-800 hover:underline">About GMTS <ArrowRight size={16} /></Link>
            </div>
            <a href={capabilityPdf} download className="mt-6 flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm font-bold text-slate-900 hover:border-teal-700"><FileText size={20} className="text-teal-800" aria-hidden="true" /> Download capability statement (PDF)</a>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-widest text-teal-800">Our capabilities</p>
        <h2 className="mt-3 font-sans text-3xl font-bold tracking-tight sm:text-4xl">What we do</h2><p className="mt-3 max-w-3xl text-lg leading-7 text-slate-600">Practical technology services for complex mission environments.</p>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(({title,body,icon:Icon}) => <Link href="/services" key={title} className="group rounded-xl border border-slate-200 p-6 transition-colors hover:border-teal-700 hover:bg-teal-50/40"><Icon size={24} className="text-teal-800" aria-hidden="true" /><h3 className="mt-4 font-sans text-lg font-bold tracking-normal">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{body}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-800 group-hover:underline">Learn more <ArrowRight size={15} aria-hidden="true" /></span></Link>)}
        </div>
      </section>
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-800">Contracting with GMTS</p><div className="mt-3 flex flex-wrap items-end justify-between gap-4"><h2 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl">Find your acquisition pathway.</h2><Link href="/contracts" className="inline-flex items-center gap-2 text-sm font-bold text-teal-800 hover:underline">All contract vehicles <ArrowRight size={17} /></Link></div>
          <p className="mt-3 max-w-3xl text-slate-600">Review GSA-verified GMTS awards and confirm ordering eligibility, scope and applicable contracting role with the procurement team.</p>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {gsaContracts.map(c => <article key={c.id} className="rounded-xl border border-slate-200 bg-white p-6"><Landmark size={22} className="text-teal-800" aria-hidden="true" /><p className="mt-4 text-xs font-bold uppercase tracking-wide text-teal-800">GSA verified</p><h3 className="mt-2 font-sans text-lg font-bold tracking-normal">{c.name}</h3><p className="mt-2 font-mono text-sm font-semibold text-slate-700">{c.contractNumber}</p><Link href="/contracts" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-800 hover:underline">Contract details <ArrowRight size={15} /></Link></article>)}
            <article className="rounded-xl border border-slate-200 bg-white p-6"><Landmark size={22} className="text-teal-800" aria-hidden="true" /><p className="mt-4 text-xs font-bold uppercase tracking-wide text-teal-800">NASA procurement</p><h3 className="mt-2 font-sans text-lg font-bold tracking-normal">NASA SEWP VI</h3><p className="mt-2 text-sm leading-6 text-slate-600">Category C service offerings. Confirm current ordering availability with the SEWP team.</p><Link href="/sewp-vi" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-800 hover:underline">SEWP information <ArrowRight size={15} /></Link></article>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 md:grid-cols-2 lg:px-8 lg:py-20">
        <div><p className="text-xs font-bold uppercase tracking-widest text-teal-800">Company</p><h2 className="mt-3 font-sans text-3xl font-bold tracking-tight sm:text-4xl">A partner for mission-focused modernization.</h2><p className="mt-4 text-lg leading-8 text-slate-600">Learn about our approach, our leadership and how GMTS works with mission partners to align technology and operational needs.</p><div className="mt-6 flex flex-wrap gap-5"><Link href="/about" className="font-bold text-teal-800 hover:underline">About Us →</Link><Link href="/partnerships" className="font-bold text-teal-800 hover:underline">Partnerships →</Link></div></div>
        <div className="rounded-2xl bg-slate-900 p-8 text-white"><h3 className="font-sans text-2xl font-bold tracking-normal">Discuss your requirements</h3><p className="mt-3 leading-7 text-slate-200">For procurement, teaming or technology service inquiries, contact the GMTS team.</p><Link href="/contact" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-slate-900 hover:bg-teal-50">Contact us <ArrowRight size={17} /></Link></div>
      </section>
    </main>
  );
}
