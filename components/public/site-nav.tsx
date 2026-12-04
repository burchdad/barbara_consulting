"use client";

import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { usePathname } from "next/navigation";
import { Menu, X, FileText } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Home" }, { href: "/about", label: "About Us" },
  { href: "/services", label: "What We Do" }, { href: "/contracts", label: "Contract Vehicles" },
  { href: "/partnerships", label: "Partnerships" }, { href: "/news", label: "News" },
];

export function SiteNav({ brand, capabilityStatementHref }: { brand: string; capabilityStatementHref: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => { setOpen(false); }, [pathname]);
  const skipHref = pathname === "/sewp-vi" || pathname === "/sewp-ordering-guide" ? "#sewp-main" : "#page-content";
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white text-slate-900 shadow-sm" onKeyDown={event => { if (event.key === "Escape" && open) { setOpen(false); button.current?.focus(); } }}>
      <a href={skipHref} className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:p-3 focus:text-slate-900 focus:outline-2 focus:outline-teal-700">Skip to main content</a>
      <div className="hidden border-b border-slate-200 bg-slate-50 text-xs text-slate-600 sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 lg:px-8"><span>Bowie, Maryland · Federal technology services</span><div className="flex gap-5"><Link href="/sewp-vi" className="font-semibold text-teal-800 hover:underline">NASA SEWP VI</Link><Link href="/contact" className="hover:underline">Contact</Link><a href="https://graymatterstechnology.tsheets.com" className="hover:underline">Employee timesheets</a></div></div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <Link href="/" aria-label={brand + " home"} className="shrink-0"><Logo companyName={brand} className="w-32 sm:w-52" /></Link>
        <nav aria-label="Primary" className="hidden items-center gap-5 xl:flex">
          {links.map(link => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={"whitespace-nowrap text-sm font-semibold hover:text-teal-800 hover:underline " + (pathname === link.href ? "text-teal-800" : "text-slate-700")}>{link.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={capabilityStatementHref} download aria-label="Download GMTS capability statement PDF" className="hidden items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:border-teal-700 hover:text-teal-800 md:flex"><FileText size={16} /> Capability PDF</a>
          <Link href="/contact" className="rounded-lg bg-teal-800 px-3 py-2.5 text-sm font-semibold text-white hover:bg-teal-900 sm:px-4">Contact</Link>
          <button ref={button} type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-nav" className="flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-slate-300 xl:hidden" onClick={() => setOpen(v => !v)}>{open ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </div>
      {open && <nav id="mobile-nav" aria-label="Mobile navigation" className="absolute inset-x-0 top-full max-h-[75vh] overflow-y-auto border-b border-slate-200 bg-white px-5 py-3 shadow-lg xl:hidden">
        <div className="mx-auto grid max-w-7xl gap-1">
          {links.map(link => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => setOpen(false)} className="rounded-lg px-4 py-3 font-semibold text-slate-800 hover:bg-teal-50">{link.label}</Link>)}
          <Link href="/sewp-vi" onClick={() => setOpen(false)} className="rounded-lg px-4 py-3 font-semibold text-slate-800 hover:bg-teal-50">NASA SEWP VI</Link>
          <a href={capabilityStatementHref} download className="rounded-lg px-4 py-3 font-semibold text-slate-800 hover:bg-teal-50">Download capability PDF</a>
        </div>
      </nav>}
    </header>
  );
}
