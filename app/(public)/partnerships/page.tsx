import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Handshake, Landmark, Network } from "lucide-react";
import { ecosystemChannels } from "@/lib/data/partnership-ecosystem";
import { getPublicPartnershipsPageData } from "@/lib/site-data";
import { capabilityStatementNotice } from "@/lib/public-entity-claims";

export const metadata: Metadata = {
  title: "Partnerships",
  description: "Explore GMTS mission partner relationships, advisors, technology channels and teaming support for public-sector modernization.",
  alternates: { canonical: "/partnerships" },
};

export default async function PartnershipsPage() {
  const { partners, contacts } = await getPublicPartnershipsPageData();
  const keyAdvisors = contacts.filter((contact) => contact.category === "advisor");
  const keyTechnologists = contacts.filter((contact) => contact.category === "technologist");

  return (
    <main id="main-content" className="bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-[#f7f8f6]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">Who we work with</p>
          <h1 className="mt-3 font-sans text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Partnerships and advisors</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">GMTS works with mission partners, acquisition advisors and technology specialists to align capabilities with public-sector requirements.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800">Discuss a partnership <ArrowRight size={16} aria-hidden /></Link>
            <a href="/capabilities/gmts-capability-statement.pdf" className="inline-flex min-h-11 items-center rounded-md border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50">Capability statement (PDF)</a>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{capabilityStatementNotice}</p>
        </div>
      </section>

      <section aria-labelledby="partners-title" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <h2 id="partners-title" className="font-sans text-3xl font-bold tracking-tight">Mission partners</h2>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">Explore the organizations listed by GMTS. Confirm the role and scope for your specific opportunity with the procurement team.</p>
        {partners.length > 0 ? (
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner) => (
              <article key={partner.id} className="flex min-w-0 flex-col rounded-xl border border-slate-200 p-6">
                {partner.logoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={partner.logoUrl} alt="" className="mb-5 h-16 max-w-full self-start object-contain" />
                ) : <Handshake className="mb-4 text-teal-700" size={28} aria-hidden />}
                <h3 className="break-words font-sans text-xl font-bold tracking-normal">{partner.name}</h3>
                {partner.websiteUrl && /^https?:\/\//i.test(partner.websiteUrl) && (
                  <a href={partner.websiteUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-teal-800 underline underline-offset-4">Visit partner website <ExternalLink size={15} aria-hidden /></a>
                )}
              </article>
            ))}
          </div>
        ) : <p className="mt-6 text-sm text-slate-600">Contact us for current teaming and partner information.</p>}
      </section>

      <section aria-labelledby="advisors-title" className="border-y border-slate-200 bg-[#f7f8f6]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
          <h2 id="advisors-title" className="font-sans text-3xl font-bold tracking-tight">Advisory and technical network</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">Published advisor and technologist contacts span acquisition, mission delivery and technology.</p>
          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            {[{ title: "Key advisors", people: keyAdvisors, icon: Landmark }, { title: "Key technologists", people: keyTechnologists, icon: Network }].map(({ title, people, icon: Icon }) => (
              <article key={title} className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-3">
                  <Icon size={24} className="text-teal-700" aria-hidden />
                  <h3 className="font-sans text-xl font-bold tracking-normal">{title}</h3>
                </div>
                {people.length > 0 ? <ul className="mt-4 divide-y divide-slate-200">
                  {people.map((person) => (
                    <li key={person.id} className="py-3"><p className="font-semibold">{person.name}</p><p className="mt-1 break-words text-sm leading-6 text-slate-600">{person.organization}</p></li>
                  ))}
                </ul> : <p className="mt-4 text-sm text-slate-600">Contact GMTS for current details.</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="teaming-title" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <h2 id="teaming-title" className="font-sans text-3xl font-bold tracking-tight">How our network supports delivery</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {ecosystemChannels.map(({ title, body }) => (
            <article key={title} className="rounded-lg border border-slate-200 p-6">
              <h3 className="font-sans text-xl font-bold tracking-normal text-teal-800">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-xl bg-slate-900 p-7 text-white sm:p-9">
          <div><h2 className="font-sans text-2xl font-bold tracking-tight">Looking to team with GMTS?</h2><p className="mt-2 max-w-xl text-slate-200">Review our contract vehicles and connect with the team to discuss the requirement.</p></div>
          <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-teal-50">Contact GMTS <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </section>
    </main>
  );
}
