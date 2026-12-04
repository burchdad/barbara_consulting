"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Megaphone } from "lucide-react";

type TickerItem = { id: string; title: string; summary: string };
export function NewsTicker({ items }: { items: TickerItem[] }) {
  const [active, setActive] = useState(0);
  if (!items.length) return null;
  const index = active % items.length;
  return <section aria-label="Latest news" className="border-y border-slate-200 bg-teal-50 text-slate-900">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-3 lg:px-8">
      <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-teal-900"><Megaphone className="size-4" aria-hidden="true" /> Latest news</div>
      <div className="min-w-0 flex-1 basis-full sm:basis-0" aria-live="polite"><p className="text-sm font-semibold leading-6">{items[index].title}</p><span className="sr-only">Announcement {index+1} of {items.length}</span></div>
      {items.length > 1 && <div className="flex items-center gap-1"><button type="button" aria-label="Previous announcement" onClick={() => setActive((index+items.length-1)%items.length)} className="grid min-h-9 min-w-9 place-items-center rounded border border-teal-700 bg-white text-teal-900 hover:bg-teal-100"><ChevronLeft size={17} /></button><button type="button" aria-label="Next announcement" onClick={() => setActive((index+1)%items.length)} className="grid min-h-9 min-w-9 place-items-center rounded border border-teal-700 bg-white text-teal-900 hover:bg-teal-100"><ChevronRight size={17} /></button></div>}
      <Link href="/news" className="text-sm font-semibold text-teal-900 underline">All updates</Link>
    </div>
  </section>;
}
