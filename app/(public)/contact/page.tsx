import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/public/contact-form";
import { getGlobalSettings } from "@/lib/site-data";
import { siteConfig } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Gray Matters Technology Services for AI consulting, federal IT modernization, contract vehicle questions and mission technology support.",
  alternates: { canonical: "/contact" },
};

const leadershipContacts = [
  { name: "Barbara A. Gray", title: "President", email: "Bgray@graymatterstech.com", phones: ["301-966-7523", "202-420-1767"] },
  { name: "Alexis Muse", title: "Operations Coordinator / AR", email: "Amuse@graymatterstech.com", phones: ["301-966-7523", "202-375-1217"] },
  { name: "Joy Hodge", title: "Admin Manager", email: "Jhodge@graymatterstech.com", phones: ["301-966-7523", "301-798-7091"] },
  { name: "Bookkeeping / Accounting Department / AP", title: "Accounting", email: "", phones: ["301-966-7523"] },
  { name: "Philip C. Katner", title: "Sr. Security Specialist / Assistant FSO", email: "", phones: ["301-966-7523", "301-717-3380"] },
];

export default async function ContactPage() {
  const settings = await getGlobalSettings();
  const email = settings?.email || siteConfig.contact.email;
  const phone = settings?.phone || siteConfig.contact.phone;
  const address = settings?.address || siteConfig.contact.address;

  return (
    <main id="main-content" className="bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-[#f7f8f6]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">Contact us</p>
          <h1 className="mt-3 font-sans text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Let&apos;s discuss your mission</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Reach out to GMTS about a modernization project, AI adoption, technology support, procurement or teaming. Share your goals so the team can help identify a practical next step.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:px-10 lg:py-16">
        <div>
          <h2 className="font-sans text-3xl font-bold tracking-tight">Get in touch</h2>
          <div className="mt-6 grid gap-4">
            <article className="flex gap-4 rounded-lg border border-slate-200 p-5">
              <Phone size={24} className="mt-1 shrink-0 text-teal-700" aria-hidden />
              <div className="min-w-0"><h3 className="font-sans text-base font-bold tracking-normal">Phone</h3><a className="mt-2 inline-block break-words text-sm font-semibold text-teal-800 underline" href={"tel:" + phone.replace(/[^+\d]/g, "")}>{phone}</a></div>
            </article>
            <article className="flex gap-4 rounded-lg border border-slate-200 p-5">
              <Mail size={24} className="mt-1 shrink-0 text-teal-700" aria-hidden />
              <div className="min-w-0"><h3 className="font-sans text-base font-bold tracking-normal">Email</h3><a className="mt-2 inline-block break-all text-sm font-semibold text-teal-800 underline" href={"mailto:" + email}>{email}</a></div>
            </article>
            <article className="flex gap-4 rounded-lg border border-slate-200 p-5">
              <MapPin size={24} className="mt-1 shrink-0 text-teal-700" aria-hidden />
              <div className="min-w-0"><h3 className="font-sans text-base font-bold tracking-normal">Location</h3><p className="mt-2 break-words text-sm leading-6 text-slate-600">{address}</p></div>
            </article>
          </div>
          <p className="mt-6 text-sm leading-6 text-slate-600">For procurement-specific information, see our <Link href="/contracts" className="font-semibold text-teal-800 underline">contract vehicles</Link> and <Link href="/sewp-vi" className="font-semibold text-teal-800 underline">NASA SEWP VI</Link> pages.</p>
        </div>

        <div id="contact-form" className="min-w-0 rounded-xl bg-slate-900 p-5 text-white sm:p-7">
          <h2 className="font-sans text-2xl font-bold tracking-tight">Send us a message</h2>
          <p className="mt-3 text-sm leading-6 text-slate-200">Tell us the organization type, challenge, timeline and desired outcome. Do not include sensitive or confidential information in this form.</p>
          <div className="mt-5"><ContactForm /></div>
          <p className="mt-4 text-xs leading-5 text-slate-200">See our <Link href="/privacy" className="font-semibold text-white underline">Privacy Policy</Link>.</p>
        </div>
      </section>

      <section aria-labelledby="contacts-title" className="border-t border-slate-200 bg-[#f7f8f6]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
          <h2 id="contacts-title" className="font-sans text-3xl font-bold tracking-tight">Direct points of contact</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">For existing projects, administration, operations or accounting, use the relevant contact below.</p>
          <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {leadershipContacts.map((contact) => (
              <article key={contact.name} className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="break-words font-sans text-lg font-bold tracking-normal">{contact.name}</h3>
                <p className="mt-1 text-sm font-medium text-teal-800">{contact.title}</p>
                <div className="mt-4 grid gap-2">
                  {contact.phones.map((number) => <a key={number} href={"tel:" + number.replace(/[^\d]/g, "")} className="inline-flex min-h-8 items-center gap-2 text-sm font-semibold text-slate-700 underline"><Phone size={15} aria-hidden />{number}</a>)}
                  {contact.email && <a href={"mailto:" + contact.email} className="flex min-h-8 items-center gap-2 break-all text-sm font-semibold text-teal-800 underline"><Mail size={15} className="shrink-0" aria-hidden />{contact.email}</a>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
