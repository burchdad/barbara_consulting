import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { getPublicCaseStudyDetailData } from "@/lib/site-data";

type CaseStudyDetailParams = { params: Promise<{ slug: string }> };

function normalizeList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string" && item.trim().length > 0) : [];
}

export async function generateMetadata({ params }: CaseStudyDetailParams): Promise<Metadata> {
  const { slug } = await params;
  const { study } = await getPublicCaseStudyDetailData(slug);
  if (!study || !study.isPublished) {
    return { title: "Case Study", alternates: { canonical: "/case-studies/" + slug } };
  }
  return { title: study.title, description: study.summary, alternates: { canonical: "/case-studies/" + study.slug } };
}

export default async function CaseStudyDetailPage({ params }: CaseStudyDetailParams) {
  const { slug } = await params;
  const { study } = await getPublicCaseStudyDetailData(slug);
  if (!study || !study.isPublished) notFound();
  const highlights = normalizeList(study.highlights);
  const metrics = normalizeList(study.metrics);
  const sections = [
    { title: "Challenge", body: study.challenge },
    { title: "Solution", body: study.solution },
    { title: "Results", body: study.results },
  ];

  return (
    <main id="main-content" className="bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-[#f7f8f6]">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <Link href="/case-studies" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-teal-800 underline underline-offset-4"><ArrowLeft size={16} aria-hidden /> Back to case studies</Link>
          <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-teal-700">Company-published case study</p>
          <h1 className="mt-3 break-words font-sans text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{study.title}</h1>
          <p className="mt-5 whitespace-pre-line break-words text-lg leading-8 text-slate-600">{study.summary}</p>
        </div>
      </section>
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="space-y-7">
          {sections.map(({ title, body }) => (
            <section key={title} className="rounded-xl border border-slate-200 p-6 sm:p-8">
              <h2 className="font-sans text-2xl font-bold tracking-tight text-teal-800">{title}</h2>
              <p className="mt-4 whitespace-pre-line break-words leading-7 text-slate-600">{body}</p>
            </section>
          ))}
        </div>
        {(highlights.length > 0 || metrics.length > 0) && (
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {[{ title: "Highlights", items: highlights }, { title: "Reported performance indicators", items: metrics }].map(({ title, items }) => (
              <section className="rounded-xl bg-[#f7f8f6] p-6" key={title}>
                <h2 className="font-sans text-2xl font-bold tracking-tight">{title}</h2>
                {items.length ? (
                  <ul className="mt-4 space-y-3">
                    {items.map((item, index) => <li className="flex gap-3 text-sm leading-6 text-slate-600" key={index}><CheckCircle2 size={18} className="mt-1 shrink-0 text-teal-700" aria-hidden /><span className="min-w-0 break-words">{item}</span></li>)}
                  </ul>
                ) : <p className="mt-4 text-sm text-slate-600">Additional information is being prepared.</p>}
              </section>
            ))}
          </div>
        )}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-xl bg-slate-900 p-7 text-white sm:p-9">
          <div><h2 className="font-sans text-2xl font-bold tracking-tight">Speak with GMTS</h2><p className="mt-2 max-w-xl text-slate-200">Confirm entity-specific experience, procurement scope and relevance to your requirement with the procurement team.</p></div>
          <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-teal-50">Contact us <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </div>
    </main>
  );
}
