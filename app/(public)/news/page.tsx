import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Major News | Gray Matters Technology Services",
  description: "Company news, upcoming initiatives, and partnerships.",
  robots: { index: false, follow: false },
};

const announcements = [
  {
    date: "January 15, 2027",
    dateTime: "2027-01-15",
    category: "Coming Soon",
    title: "Cybersecurity Academy",
    body: "GMTS is developing a Cybersecurity Academy, with a target completion date of January 15, 2027. The planned academy is intended to offer online courses across cybersecurity disciplines and easy online payment options. Accreditation is planned; certification testing locations are to be determined.",
  },
  {
    date: "November 2026",
    dateTime: "2026-11",
    category: "Strategic Partnership",
    title: "Transportation and logistics training",
    body: "CEO Danielle Carr entered into an agreement with CUMTO SBTTAC as a small business partner working with Beyond the Wheels to deliver logistics and transportation training for future entrepreneurs pursuing advanced transportation careers.",
  },
  {
    date: "October 2026",
    dateTime: "2026-10",
    category: "International Trade Mission",
    title: "St. Kitts and Nevis",
    body: "CEO Danielle Carr signed an agreement with St. Kitts and Nevis to work with U.S. small businesses to help the federation bring IT, hospital, and other support services to the island.",
  },
];

export default function MajorNewsPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#020617] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(34,211,238,0.16),transparent_40%)]" />
      <section className="relative mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-300">Gray Matters Technology Services</p>
        <h1 className="mt-4 text-5xl font-black uppercase leading-none sm:text-6xl">Major News</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">The latest initiatives, strategic relationships, and international developments from GMTS.</p>
        <p className="mt-6 inline-flex rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-2 text-sm font-semibold text-amber-100">Draft preview · Pending leadership approval</p>
        <div className="mt-12 grid gap-5">
          {announcements.map((item) => (
            <article key={item.dateTime} className="grid gap-6 rounded-xl border border-cyan-200/20 bg-white/[0.035] p-6 sm:grid-cols-[12rem_1fr] sm:p-8">
              <div>
                <time dateTime={item.dateTime} className="block text-sm font-bold text-cyan-200">{item.date}</time>
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{item.category}</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold leading-tight sm:text-3xl">{item.title}</h2>
                <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
        <Link href="/" className="mt-10 inline-flex rounded-md border border-cyan-200/30 px-5 py-3 font-semibold text-cyan-100 hover:bg-cyan-200/10">Return to Home</Link>
      </section>
    </main>
  );
}
