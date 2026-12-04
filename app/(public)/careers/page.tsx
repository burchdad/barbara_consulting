import type { Metadata } from "next";
import { GraduationCap, ShieldCheck, Target } from "lucide-react";
import { CareersClient } from "@/components/public/careers-client";
import { siteConfig } from "@/lib/config/site";
import { getPublicCareersPageData } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Careers",
  description: "Explore careers with Gray Matters Technology Services supporting responsible AI, secure systems, and federal mission technology delivery.",
  alternates: { canonical: "/careers" },
};

const principles = [
  { title: "Mission-driven work", body: "Support agencies and partners modernizing important workflows and technology systems.", icon: Target },
  { title: "Responsible engineering", body: "Build with security judgment, human oversight and accountability.", icon: ShieldCheck },
  { title: "Professional growth", body: "Develop capability through focused learning, applied experience and collaboration.", icon: GraduationCap },
];

export default async function CareersPage() {
  const { jobs } = await getPublicCareersPageData();
  return (
    <main id="main-content" className="bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-[#f7f8f6]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">Careers</p>
          <h1 className="mt-3 max-w-4xl font-sans text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Build technology for meaningful missions</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{siteConfig.careers.subtext}</p>
          <a href="#open-roles" className="mt-6 inline-flex min-h-11 items-center rounded-md bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800">View open roles</a>
        </div>
      </section>
      <section id="open-roles" aria-labelledby="roles-title" className="mx-auto max-w-7xl scroll-mt-32 px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <h2 id="roles-title" className="font-sans text-3xl font-bold tracking-tight">Current opportunities</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">Filter published jobs by location, job type or keyword. Review the posting for role-specific qualifications, compensation and benefits.</p>
        <div className="mt-7"><CareersClient jobs={jobs} /></div>
      </section>
      <section aria-labelledby="culture-title" className="border-t border-slate-200 bg-[#f7f8f6]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
          <h2 id="culture-title" className="font-sans text-3xl font-bold tracking-tight">Our approach to work</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {principles.map(({ title, body, icon: Icon }) => (
              <article key={title} className="rounded-xl border border-slate-200 bg-white p-6">
                <Icon size={27} className="text-teal-700" aria-hidden />
                <h3 className="mt-4 font-sans text-xl font-bold tracking-normal">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
