import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Megaphone } from "lucide-react";
import { getPublishedNews } from "@/lib/news";
import { publicMediaUrl } from "@/lib/news-content";

export const metadata: Metadata = {
  title: "News and Announcements",
  description: "Read company announcements from Gray Matters Technology Services.",
  alternates: { canonical: "/news" },
};

export default async function NewsPage() {
  const news = await getPublishedNews();
  return (
    <main id="news-main" tabIndex={-1} className="min-h-[65vh] bg-[#050a12] text-slate-100">
      <section className="relative border-b border-cyan-200/15 bg-[radial-gradient(ellipse_at_top_right,rgba(8,145,178,0.22),transparent_65%)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-300">Company updates</p>
          <h1 className="mt-4 text-4xl font-black uppercase leading-tight text-white sm:text-5xl">News and announcements</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">Stay up to date with company announcements provided by Gray Matters Technology Services.</p>
          <Link href="/" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan-200 underline underline-offset-4">Return to home <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-12 sm:px-6 lg:px-10">
        {news.length > 0 ? news.map(item => (
          <article key={item.id} className="rounded-xl border border-cyan-200/15 bg-white/[0.045] p-6 sm:p-8">
            <Megaphone size={22} className="text-cyan-200" aria-hidden="true" />
            <h2 className="mt-4 break-words text-2xl font-bold tracking-normal text-white">{item.title}</h2>
            <p className="mt-3 whitespace-pre-line break-words text-base leading-7 text-slate-200">{item.summary}</p>
            <div className="mt-3 flex flex-wrap gap-4">
              {publicMediaUrl(item.photoUrl) && <a href={publicMediaUrl(item.photoUrl)!} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan-200 underline underline-offset-4" aria-label={"View photo for " + item.title + " (opens in new tab)"}>View photo <ArrowRight size={16} aria-hidden="true" /></a>}
              {publicMediaUrl(item.videoUrl) && <a href={publicMediaUrl(item.videoUrl)!} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan-200 underline underline-offset-4" aria-label={"Watch video for " + item.title + " (opens in new tab)"}>Watch video <ArrowRight size={16} aria-hidden="true" /></a>}
            </div>
          </article>
        )) : <p className="rounded-xl border border-cyan-200/15 p-6 text-slate-300">No announcements are currently published.</p>}
        <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 font-semibold text-cyan-200 underline underline-offset-4">Contact GMTS about an announcement. <ArrowRight size={16} aria-hidden="true" /></Link>
      </section>
    </main>
  );
}
