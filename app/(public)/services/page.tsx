import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BrainCircuit, BriefcaseBusiness, CloudCog, Database, Layers3, ShieldCheck } from "lucide-react";
import { JsonLd } from "@/components/public/json-ld";
import { siteConfig } from "@/lib/config/site";
import { getPublishedData } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore federal IT modernization, AI consulting, workflow automation, cybersecurity readiness, cloud, data, and mission technology services.",
  alternates: { canonical: "/services" },
};

const capabilities = [
  { title: "AI strategy & adoption", body: "AI readiness, responsible governance, roadmaps and team enablement.", icon: BrainCircuit },
  { title: "IT modernization", body: "Application modernization, systems integration and low-code workflow automation.", icon: Layers3 },
  { title: "Cybersecurity readiness", body: "Risk assessment, compliance documentation, cybersecurity and ATO readiness support.", icon: ShieldCheck },
  { title: "Cloud & operations", body: "Cloud services, infrastructure, help desk and service operations support.", icon: CloudCog },
  { title: "Data & analytics", body: "Data engineering, reporting, performance management and decision support.", icon: Database },
  { title: "Mission & program support", body: "Program management, logistics, acquisition support and training.", icon: BriefcaseBusiness },
];

const steps = [
  { title: "Discover", body: "Understand mission priorities, existing systems, stakeholders and constraints." },
  { title: "Design", body: "Plan a practical solution around security, data, governance and workflow." },
  { title: "Deliver", body: "Implement agreed improvements, integration and adoption support." },
  { title: "Improve", body: "Review performance and refine the solution against the agreed goals." },
];

export default async function ServicesPage() {
  const { services } = await getPublishedData();
  const servicesStructuredData = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Services", item: siteConfig.url + "/services" },
    ] },
    { "@context": "https://schema.org", "@type": "Service", "@id": siteConfig.url + "/services#service", name: "AI consulting and federal IT modernization services",
      serviceType: capabilities.map(({ title }) => title),
      provider: { "@type": "Organization", name: siteConfig.companyName, url: siteConfig.url },
      areaServed: { "@type": "Country", name: "United States" },
      audience: { "@type": "Audience", audienceType: "Federal agencies, public-sector partners, and mission technology teams" },
      description: "Gray Matters Technology Services helps agencies and partners assess AI readiness, modernize applications, automate workflows, strengthen cybersecurity readiness, and improve mission technology operations." },
  ];

  return (
    <main id="main-content" className="bg-white text-slate-900">
      <JsonLd data={servicesStructuredData} />
      <section className="border-b border-slate-200 bg-[#f7f8f6]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">What we do</p>
          <h1 className="mt-3 max-w-4xl font-sans text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Technology services for critical missions</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">GMTS helps federal agencies, public-sector partners and mission technology teams plan, build and sustain secure systems, responsible AI and more efficient operations.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800">Discuss your needs <ArrowRight size={16} aria-hidden /></Link>
            <Link href="/contracts" className="inline-flex min-h-11 items-center rounded-md border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50">Contract vehicles</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="capabilities-title" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <h2 id="capabilities-title" className="font-sans text-3xl font-bold tracking-tight">Our core capabilities</h2>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(({ title, body, icon: Icon }) => (
            <article key={title} className="rounded-xl border border-slate-200 p-6">
              <div className="inline-flex rounded-lg bg-teal-50 p-3 text-teal-700"><Icon size={25} aria-hidden /></div>
              <h3 className="mt-4 font-sans text-xl font-bold tracking-normal">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
      </section>

      {services.length > 0 && (
        <section aria-labelledby="services-title" className="border-y border-slate-200 bg-[#f7f8f6]">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
            <h2 id="services-title" className="font-sans text-3xl font-bold tracking-tight">Service offerings in detail</h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-600">Explore the specific offerings currently listed by GMTS. We will confirm fit and scope when discussing your requirement.</p>
            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {services.map((service) => (
                <article key={service.id} className="rounded-lg border border-slate-200 bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">{service.category}</p>
                  <h3 className="mt-2 font-sans text-xl font-bold tracking-normal">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="approach-title" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <h2 id="approach-title" className="font-sans text-3xl font-bold tracking-tight">How we work</h2>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, body }, index) => (
            <article key={title} className="rounded-lg border-t-4 border-teal-700 bg-[#f7f8f6] p-5">
              <p className="text-sm font-semibold text-teal-700">STEP {index + 1}</p>
              <h3 className="mt-2 font-sans text-xl font-bold tracking-normal">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-xl bg-slate-900 p-7 text-white sm:p-9">
          <div>
            <h2 className="font-sans text-2xl font-bold tracking-tight">Planning an acquisition?</h2>
            <p className="mt-2 max-w-xl text-slate-200">Review the verified contract identifiers and confirm applicable scope and eligibility with the procurement team.</p>
          </div>
          <Link href="/contracts" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-teal-50">Review contract vehicles <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </section>
    </main>
  );
}
