import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileSearch } from "lucide-react";
import { getPublicCaseStudiesPageData } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Explore company-published Gray Matters Technology Services case studies in modernization, AI, workflow intelligence and mission technology.",
  alternates: { canonical: "/case-studies" },
};

export default async function CaseStudiesPage() {
  const { studies } = await getPublicCaseStudiesPageData();
  return (
    <main id="main-content" className="bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-[#f7f8f6]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">Case studies</p>
          <h1 className="mt-3 max-w-4xl font-sans text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Technology and mission delivery in practice</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Explore company-published examples of modernization, AI strategy, workflow improvement and operational support. Contact GMTS to confirm scope, attribution and applicability to your mission.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16" aria-labelledby="studies-title">
        <h2 id="studies-title" className="font-sans text-3xl font-bold tracking-tight">Published case studies</h2>
        {studies.length > 0 ? (
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {studies.map((study) => (
              <article key={study.id} className="flex min-w-0 flex-col rounded-xl border border-slate-200 p-6">
                <FileSearch size={26} className="text-teal-700" aria-hidden />
                <h3 className="mt-4 break-words font-sans text-xl font-bold tracking-normal">{study.title}</h3>
                <p className="mt-3 flex-1 whitespace-pre-line text-sm leading-6 text-slate-600">{study.summary}</p>
                <Link href={"/case-studies/" + study.slug} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-teal-800 underline underline-offset-4">Read case study <ArrowRight size={16} aria-hidden /></Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-7 rounded-xl border border-slate-200 bg-[#f7f8f6] p-7">
            <FileSearch size={28} className="text-teal-700" aria-hidden />
            <h3 className="mt-3 font-sans text-xl font-bold tracking-normal">More case studies are being prepared.</h3>
            <p className="mt-2 leading-7 text-slate-600">Contact GMTS to discuss experience relevant to your requirements.</p>
          </div>
        )}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-xl bg-slate-900 p-7 text-white sm:p-9">
          <div><h2 className="font-sans text-2xl font-bold tracking-tight">Discuss your mission</h2><p className="mt-2 max-w-xl text-slate-200">Explore services or talk with the procurement team about the scope of your requirement.</p></div>
          <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-teal-50">Contact GMTS <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </section>
    </main>
  );
}
