import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import {
  ArrowRight,
  Landmark,
  Layers3,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/public/reveal";
import { HomepageCinematicScene } from "@/components/public/homepage-cinematic-scene";
import { getPublishedData } from "@/lib/site-data";
import { siteConfig } from "@/lib/config/site";

const featuredAudience = ["Federal IT","Program delivery","Mission support"];

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const procurementIcons = [ShieldCheck, Layers3, Sparkles];


export default async function HomePage() {
  const { testimonials } = await getPublishedData();
  const procurementNodes = [{name:"GSA MAS",agency:"GSA"},{name:"NASA SEWP VI",agency:"NASA"},{name:"GSA OASIS+",agency:"GSA"},{name:"FAA eFAST",agency:"FAA"}].map((contract, index) => ({
    title: contract.name,
    body: contract.agency,
    Icon: procurementIcons[index] ?? ShieldCheck,
  }));
  const heroEyebrow = "Federal Technology & Mission Support";
  const heroHeadline = "Gray Matters Technology Services";
  const heroSubheadline = "A small business delivering secure technology solutions, program and grants management, workforce development, and logistics support to federal agencies and mission partners.";
  const capabilityStatementUrl = siteConfig.media.capabilityStatementUrl;
  return (
    <HomepageCinematicScene
      sceneSettings={{
        type: "mesh",
        glow: "blue",
        particles: true,
        parallax: true,
      }}
    >
      {/* HERO */}
      <section className="home-hero relative isolate min-h-screen overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/greyaivideo.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.96)_0%,rgba(2,6,23,0.82)_44%,rgba(2,6,23,0.52)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(34,211,238,0.22),transparent_30%),radial-gradient(circle_at_18%_78%,rgba(168,85,247,0.14),transparent_28%)]" />
        <div className="hero-section-dissolve absolute inset-x-0 bottom-0" />

        <Section className="relative z-10 flex min-h-screen items-end pb-24 pt-36 lg:pb-32">
          <Reveal className="w-full">
            <div className="mx-auto w-full max-w-[92rem] text-center">
              <div className="mx-auto mb-10 inline-flex flex-col gap-3 border border-cyan-200/20 bg-black/35 p-3 shadow-[0_24px_80px_rgba(34,211,238,0.1)] backdrop-blur sm:flex-row sm:items-center sm:p-4">
                <Logo companyName="Gray Matters Technology Services" className="w-60 sm:w-80" />

                <div className="hidden h-16 w-px bg-cyan-200/30 sm:block" />

                <div className="flex h-28 w-28 items-center justify-center bg-white p-2 sm:h-32 sm:w-32">
                  <img
                    src="/sagetech-logo-tight.png"
                    alt="SageTech Solutions"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>

              <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-cyan-200">{heroEyebrow}</p>

              <h1 className="mx-auto max-w-[90rem] text-5xl font-black uppercase leading-[0.92] text-white sm:text-7xl lg:text-8xl 2xl:text-[8.5rem]">
                {heroHeadline}
              </h1>

              <p className="mx-auto mt-8 max-w-5xl text-lg leading-8 text-slate-200 sm:text-xl">{heroSubheadline}</p>

              <div className="relative z-30 mt-10 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="premium-button pointer-events-auto rounded-full bg-white px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-slate-950 transition hover:bg-cyan-200"
                >
                  Contact Our Team
                </Link>

                <a
                  href={capabilityStatementUrl}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="premium-button pointer-events-auto rounded-full border border-white/35 bg-white/5 px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-white backdrop-blur transition hover:border-cyan-200 hover:text-cyan-100"
                >
                  Capabilities Statement
                </a>
              </div>

            </div>
          </Reveal>
        </Section>
      </section>

      {/* POSITIONING / ABOUT PREVIEW */}
      <Section className="home-about-transition relative overflow-visible py-24 lg:py-32">
        <div aria-hidden className="about-angle-field">
          <div className="about-angle-plane about-angle-plane-a" />
          <div className="about-angle-plane about-angle-plane-b" />
          <div className="about-angle-plane about-angle-plane-c" />
        </div>

        <div className="relative z-10 grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal variant="angleLeft">
            <div className="relative">
              <div aria-hidden className="about-title-rail" />
              <p className="text-xs uppercase tracking-[0.32em] text-cyan-300">
                Who We Are
              </p>

              <h2 className="mt-4 text-5xl font-black uppercase leading-[0.95] text-white sm:text-6xl">
                Technology expertise. Mission-focused delivery.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.05} variant="tiltRight">
            <div className="about-graph-stack grid gap-5">


              <div className="about-copy-float relative p-6 sm:p-8">
                <p className="text-lg leading-8 text-slate-300">
                  Gray Matters Technology Services brings together engineering, cybersecurity, data analysis, grants and program management, workforce development, and logistics to support public-sector missions.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {featuredAudience.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-cyan-200/20 px-4 py-3 text-center text-xs uppercase tracking-[0.16em] text-cyan-100"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <Link
                  href="/about"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-cyan-200 transition hover:text-white"
                >
                  Learn About the Firm <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="relative py-24 lg:py-32" id="capabilities">
        <Reveal><p className="text-xs uppercase tracking-[0.32em] text-cyan-300">What we do</p>
        <h2 className="mt-4 text-5xl font-black uppercase leading-[0.95] text-white sm:text-6xl">Core capabilities</h2></Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["AI Software DevSecOps","Secure-by-design AI software pipelines with automated testing, scanning and continuous compliance."],
            ["AI Data Analysis","Turn mission and program data into clear insight with machine learning, dashboards and forecasting."],
            ["Cybersecurity – Threat Modeling","Identify risks early and design controls that protect systems, people and data."],
            ["Penetration Testing","Authorized security assessments of networks, applications and cloud environments, with actionable remediation."],
            ["AI Risk Management Framework","Govern AI responsibly with NIST AI RMF-aligned assessments, policies and monitoring."],
            ["Workforce Development","Upskilling and career pathways that build a ready, technology-capable workforce."],
            ["Peer Monitoring for Grantees","Structured peer review and monitoring that strengthens grantee performance and compliance."],
            ["Grants Management","End-to-end support from application through award, reporting and closeout."],
            ["Logistics","Planning and coordination of supply chain, shipping and on-the-ground operations."],
            ["AI Training","Hands-on AI literacy and applied training for leaders, staff and technical teams."],
            ["Other","Contact us to discuss additional needs."]
          ].map(([title,body]) => <article key={title} className="border border-white/10 bg-white/[0.035] p-6"><h3 className="text-xl font-black uppercase text-white">{title}</h3><p className="mt-4 leading-7 text-slate-300">{body}</p></article>)}
        </div>
        <Link href="/services" className="mt-8 inline-flex text-cyan-200 underline">Explore our services</Link>
      </Section>
      <Section className="py-20" id="federal-experience">
        <Reveal><h2 className="text-4xl font-black uppercase text-white">Federal agency experience</h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 text-slate-200">
          {["U.S. Department of State Consular Affairs","U.S. Department of Labor, ETA & OCIO","U.S. Department of Health & Human Services ACF, FYSB RHY & APP","U.S. Department of Education","Internal Revenue Service","USDA FSA"].map(name => <li key={name} className="border border-white/10 p-4">{name}</li>)}
        </ul><h3 className="mt-10 text-2xl font-bold text-white">Corporate certifications</h3>
        <ul className="mt-4 grid gap-3 text-slate-200"><li>Maryland MBE/DBE certification – Department of Transportation</li><li>CMMI Level 3 Development Certification</li><li>ISO 9001 Certification</li></ul>
        <Link href="/contracts" className="mt-8 inline-flex text-cyan-200 underline">View contract vehicles</Link></Reveal>
      </Section>

      {/* PROCUREMENT / CONTRACTS TEASER */}
      <Section className="procurement-route-section relative overflow-visible py-28 lg:py-36">
        <div aria-hidden className="procurement-route-field">
          <div className="procurement-route-outline" />
          <div className="procurement-route-plane procurement-route-plane-a" />
          <div className="procurement-route-plane procurement-route-plane-b" />
          <div className="procurement-route-beam" />
        </div>

        <div className="relative z-10 grid gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:items-center">
          <Reveal variant="angleLeft">
            <div className="procurement-route-map relative">
              <div aria-hidden className="procurement-route-line">
                <span className="procurement-route-pulse procurement-route-pulse-a" />
                <span className="procurement-route-pulse procurement-route-pulse-b" />
              </div>

              <div className="procurement-node-grid">
                {procurementNodes.map(({ title, body, Icon }, index) => (
                  <Link href="/contracts"
                    key={title}
                    className={`procurement-node procurement-node-${index + 1}`}
                  >
                    <span className="procurement-node-index">
                      0{index + 1}
                    </span>
                    <Icon className="text-cyan-200" size={22} />
                    <h3 className="mt-5 text-base font-black uppercase leading-tight text-white">
                      {title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-400">
                      {body}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} variant="tiltRight">
            <div className="procurement-copy relative lg:justify-self-end">
              <div className="inline-flex h-12 w-12 items-center justify-center border border-cyan-200/25 bg-cyan-200/5 text-cyan-200">
                <Landmark size={23} />
              </div>

              <p className="mt-6 text-xs uppercase tracking-[0.32em] text-cyan-300">
                Acquisition Channel
              </p>

              <h2 className="mt-4 max-w-2xl text-5xl font-black uppercase leading-[0.92] text-white sm:text-6xl">
                Clear pathways for public-sector partners.
              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-slate-300">
                For agencies and partners who need a direct acquisition route,
                contract vehicle and procurement details are organized as one
                focused access layer.
              </p>

              <Link
                href="/contracts"
                className="mt-8 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-cyan-200 transition hover:text-white"
              >
                View Contract Vehicles <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* TESTIMONIALS - ONLY SHOW IF REAL TESTIMONIALS EXIST */}
      {testimonials.length > 0 && (
        <Section className="py-20 lg:py-28">
          <Reveal>
            <div className="flex items-center gap-3 text-slate-300">
              <ShieldCheck size={18} className="text-cyan-300" />

              <p className="text-xs uppercase tracking-[0.24em]">
                Trust and Performance
              </p>
            </div>

            <h2 className="mt-3 text-5xl font-black uppercase text-white sm:text-6xl">
              Client Perspectives
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {testimonials.slice(0, 3).map((item, index) => (
                <Reveal key={item.id} delay={0.05 + index * 0.05}>
                  <article className="rounded-2xl border border-white/10 bg-white/[0.035] p-7">
                    <Quote size={18} className="text-cyan-300" />

                    <p className="mt-4 text-lg leading-7 text-white">
                      “{item.quote}”
                    </p>

                    <p className="mt-6 text-sm font-semibold text-cyan-200">
                      {item.authorName}
                    </p>

                    <p className="text-xs text-slate-400">
                      {item.authorTitle} • {item.organization}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </Section>
      )}

    </HomepageCinematicScene>
  );
}
