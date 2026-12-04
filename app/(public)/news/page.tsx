import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedNews } from "@/lib/news";
import { Megaphone } from "lucide-react";

export const metadata: Metadata = { title: "News and announcements", description: "Read the latest company announcements from Gray Matters Technology Services.", alternates: { canonical: "/news" } };
export default async function NewsPage() {
  const news = await getPublishedNews();
  return <main id="main-content" tabIndex={-1} className="min-h-[65vh] bg-white text-slate-900"><section className="border-b border-slate-200 bg-slate-50"><div className="mx-auto max-w-5xl px-5 py-14 lg:px-8"><p className="text-xs font-bold uppercase tracking-widest text-teal-800">Company updates</p><h1 className="mt-3 font-sans text-4xl font-bold tracking-tight sm:text-5xl">News and announcements</h1><p className="mt-4 max-w-3xl text-lg leading-7 text-slate-600">Stay up to date with Gray Matters Technology Services. Announcements are provided by GMTS.</p></div></section><section className="mx-auto grid max-w-5xl gap-5 px-5 py-12 lg:px-8">{news.length ? news.map(item => <article key={item.id} className="rounded-xl border border-slate-200 p-6 sm:p-8"><Megaphone className="text-teal-800" size={22} aria-hidden="true" /><h2 className="mt-4 font-sans text-2xl font-bold tracking-normal">{item.title}</h2><p className="mt-3 whitespace-pre-line text-base leading-7 text-slate-700">{item.summary}</p></article>) : <p className="rounded-xl border border-slate-200 p-8 text-slate-700">No announcements are currently published.</p>}<Link href="/contact" className="font-semibold text-teal-800 underline">Contact GMTS about an announcement.</Link></section></main>;
}
