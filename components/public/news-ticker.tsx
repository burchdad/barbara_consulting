"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Megaphone } from "lucide-react";

type TickerItem = { id: string; title: string; summary: string };

export function NewsTicker({ items }: { items: TickerItem[] }) {
  const [active, setActive] = useState(0);
  if (items.length === 0) return null;
  const index = active % items.length;
  return (
    <section aria-label="Latest news" className="relative z-20 border-y border-cyan-200/20 bg-[#081322] text-slate-100">
      <div className="mx-auto flex max-w-[92rem] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6 lg:px-10">
        <div className="flex shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan-200">
          <Megaphone size={16} aria-hidden="true" /> Latest news
        </div>
        <div className="order-3 min-w-0 basis-full sm:order-none sm:flex-1 sm:basis-0" aria-live="polite" aria-atomic="true">
          <p className="break-words text-sm font-semibold leading-6 text-white">{items[index].title}</p>
          <span className="sr-only">Announcement {index + 1} of {items.length}</span>
        </div>
        <div className="ml-auto flex shrink-0 flex-wrap items-center gap-2">
          {items.length > 1 && (
            <>
              <button type="button" aria-label="Previous announcement" onClick={() => setActive((index + items.length - 1) % items.length)} className="grid min-h-11 min-w-11 place-items-center rounded border border-cyan-200/35 text-cyan-100 hover:bg-cyan-200/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200">
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next announcement" onClick={() => setActive((index + 1) % items.length)} className="grid min-h-11 min-w-11 place-items-center rounded border border-cyan-200/35 text-cyan-100 hover:bg-cyan-200/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200">
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </>
          )}
          <Link href="/news" className="ml-1 inline-flex min-h-11 items-center text-sm font-semibold text-cyan-100 underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200">
            All updates
          </Link>
        </div>
      </div>
    </section>
  );
}
