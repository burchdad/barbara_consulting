import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Headphones, Radio, Video } from "lucide-react";
import { capabilityStatementNotice } from "@/lib/public-entity-claims";

export const metadata: Metadata = {
  title: "Podcasts & Webinars",
  description: "Explore planned AI readiness conversations, federal modernization webinars, procurement briefs and public-sector technology resources.",
  alternates: { canonical: "/podcasts-webinars" },
};

const topics = [
  { title: "AI readiness", body: "Responsible adoption, operational fit, workforce preparation and modernization planning.", icon: Radio },
  { title: "Federal modernization", body: "Secure automation, data, cloud, compliance and practical modernization.", icon: Video },
  { title: "Procurement and teaming", body: "Contract vehicles, capability positioning, strategic partnerships and bid readiness.", icon: Headphones },
];

export default function PodcastsWebinarsPage() {
  return (
    <main id="main-content" className="bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-[#f7f8f6]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">Resources</p>
          <h1 className="mt-3 font-sans text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Podcasts and webinars</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">A place for GMTS conversations and briefings about responsible AI, secure modernization, cybersecurity, procurement and mission technology.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800">Request a topic <ArrowRight size={16} aria-hidden /></Link>
            <a href="/capabilities/gmts-capability-statement.pdf" download className="inline-flex min-h-11 items-center rounded-md border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50">Capability statement (PDF)</a>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{capabilityStatementNotice}</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16" aria-labelledby="topics-title">
        <h2 id="topics-title" className="font-sans text-3xl font-bold tracking-tight">Topics we plan to cover</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {topics.map(({ title, body, icon: Icon }) => (
            <article key={title} className="rounded-xl border border-slate-200 p-6">
              <Icon size={27} className="text-teal-700" aria-hidden />
              <h3 className="mt-4 font-sans text-xl font-bold tracking-normal">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-xl border border-slate-200 bg-[#f7f8f6] p-7 sm:p-9">
          <h2 className="font-sans text-2xl font-bold tracking-tight">Upcoming events and recordings</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">Dates, registration and recordings will be listed when confirmed. For current information, or to suggest a future topic, contact our team.</p>
          <Link href="/contact" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-teal-800 underline underline-offset-4">Contact us <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </section>
    </main>
  );
}
