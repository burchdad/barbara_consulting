import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, MapPin, ShieldCheck, Target } from "lucide-react";
import { siteConfig } from "@/lib/config/site";
import { getPublishedData } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Gray Matters Technology Services, our leadership, US federal technology service areas and commitment to secure modernization.",
  alternates: { canonical: "/about" },
};

const principles = [
  { title: "Mission-first strategy", body: "Align modernization priorities with operational needs and the realities of public-sector delivery.", icon: Target },
  { title: "Responsible AI adoption", body: "Bring security, governance and human accountability to new technology.", icon: Compass },
  { title: "Secure modernization", body: "Plan for continuity, cybersecurity readiness and long-term operational value.", icon: ShieldCheck },
];

export default async function AboutPage() {
  const { leadership } = await getPublishedData();

  return (
    <main id="main-content" className="bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-[#f7f8f6]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.25fr_.75fr] lg:items-center lg:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">About us</p>
            <h1 className="mt-3 max-w-3xl font-sans text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Gray Matters Technology Services</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">We help federal agencies and public-sector partners modernize IT, improve mission operations and adopt AI responsibly. Our approach combines technology strategy, secure systems and practical implementation.</p>
            <Link href="/services" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">Explore our services <ArrowRight size={17} aria-hidden /></Link>
          </div>
          <aside className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <MapPin className="text-teal-700" size={26} aria-hidden />
            <h2 className="mt-3 font-sans text-xl font-bold tracking-normal">Where we operate</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">Headquartered in Bowie, Maryland, GMTS supports US federal and public-sector organizations. Contact us to discuss the scope and delivery needs of your project.</p>
            <Link href="/contact" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-teal-800 underline underline-offset-4">Get in touch <ArrowRight size={16} aria-hidden /></Link>
          </aside>
        </div>
      </section>

      <section aria-labelledby="mission-title" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <h2 id="mission-title" className="font-sans text-3xl font-bold tracking-tight">Our purpose</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <article className="rounded-xl border border-slate-200 p-6">
            <h3 className="font-sans text-xl font-bold tracking-normal text-teal-800">Mission</h3>
            <p className="mt-3 leading-7 text-slate-600">{siteConfig.about.missionStatement}</p>
          </article>
          <article className="rounded-xl border border-slate-200 p-6">
            <h3 className="font-sans text-xl font-bold tracking-normal text-teal-800">Vision</h3>
            <p className="mt-3 leading-7 text-slate-600">{siteConfig.about.visionStatement}</p>
          </article>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {principles.map(({ title, body, icon: Icon }) => (
            <article key={title} className="rounded-lg bg-[#f7f8f6] p-5">
              <Icon size={24} className="text-teal-700" aria-hidden />
              <h3 className="mt-3 font-sans text-lg font-semibold tracking-normal">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-2" aria-label="Our values">
          {siteConfig.about.values.map((value) => <span key={value} className="rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-900">{value}</span>)}
        </div>
      </section>

      <section id="firm-overview" aria-labelledby="leadership-title" className="border-y border-slate-200 bg-[#f7f8f6]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
          <h2 id="leadership-title" className="font-sans text-3xl font-bold tracking-tight">Our leadership</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">Leadership spans federal delivery, technology strategy, cybersecurity, data, AI and contracts.</p>
          {leadership.length > 0 ? (
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {leadership.map((leader) => (
                <article key={leader.id} className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
                  <div className="flex items-center gap-4">
                    {leader.photoUrl ? (
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-slate-100">
                        <Image src={leader.photoUrl} alt="" fill sizes="64px" className="object-cover" />
                      </div>
                    ) : <span aria-hidden className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-teal-50 font-semibold text-teal-800">{leader.name.trim().split(/\s+/).map((word) => word[0]).join("").slice(0, 2)}</span>}
                    <div className="min-w-0">
                      <h3 className="break-words font-sans text-lg font-bold tracking-normal">{leader.name}</h3>
                      <p className="mt-1 text-sm font-medium text-teal-800">{leader.title}</p>
                    </div>
                  </div>
                  <p className="mt-4 whitespace-pre-line text-sm leading-6 text-slate-600">{leader.fullBio || leader.shortBio}</p>
                </article>
              ))}
            </div>
          ) : <p className="mt-6 text-sm text-slate-600">Contact us for current leadership and procurement information.</p>}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 rounded-xl bg-slate-900 p-7 text-white sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-sans text-2xl font-bold tracking-tight">Let’s discuss your mission.</h2>
            <p className="mt-2 max-w-xl text-slate-200">Review our acquisition pathways, or connect with the team to talk through your modernization needs.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contracts" className="inline-flex min-h-11 items-center rounded-md border border-white/40 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800">Contract vehicles</Link>
            <Link href="/contact" className="inline-flex min-h-11 items-center rounded-md bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-teal-50">Contact us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
