import type { Metadata } from "next";
import Link from "next/link";
import {
  Mail,
  Phone,
} from "lucide-react";

import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/public/reveal";
import { getPublicContractsPageData } from "@/lib/site-data";
import { getPublicContractStatus, getGsaVerification } from "@/lib/public-contracts";
import { gmtsDesignations, gmtsUei } from "@/lib/public-entity-claims";

export const metadata: Metadata = {
  title: "Contract Vehicles",
  description:
    "Review contract vehicles, procurement pathways, capability statement access, and public-sector acquisition details for Gray Matters Technology Services.",
  alternates: {
    canonical: "/contracts",
  },
};

const supportAreas = [
  "AI strategy",
  "AI-agile software",
  "Application modernization",
  "Cloud services",
  "Cybersecurity and ATO",
  "ServiceNow and help desk",
  "Data reporting",
  "Low-code automation",
  "Logistics support",
];

const procurementSignals = gmtsDesignations;

const pastClients = ["U.S. Department of State Consular Affairs","U.S. Department of Labor, ETA & OCIO","U.S. Department of Health & Human Services ACF, FYSB RHY & APP","U.S. Department of Education","Internal Revenue Service","USDA FSA"];

export default async function ContractsPage() {
  const { contracts, procurementContracts } = await getPublicContractsPageData();

  const vehicleOrder = (name: string) => /MAS|Multiple Award Schedule/i.test(name) ? 0 : /SEWP/i.test(name) ? 1 : /OASIS/i.test(name) ? 2 : 3;
  const publishedContracts = contracts.filter(contract => /MAS|Multiple Award Schedule|SEWP|OASIS|eFAST/i.test(contract.name)).sort((a,b) => vehicleOrder(a.name) - vehicleOrder(b.name));
  const agencyExperience = pastClients;
  const procurementContacts = procurementContracts.filter(contract => /MAS|Multiple Award Schedule|SEWP|OASIS|eFAST/i.test(contract.name))
    .map((contract) => ({
      name: /OASIS/i.test(contract.name) ? "Christa Moyer" : contract.programManager,
      title: contract.name,
      email: /OASIS/i.test(contract.name) ? "cmoyer@graymatterstech.com" : contract.email,
      phone: /OASIS/i.test(contract.name) ? "410-725-1155" : contract.phone,
    }))
    .filter((contact, index, list) => list.findIndex((item) => item.email.toLowerCase() === contact.email.toLowerCase() && item.phone.replace(/\D/g, "") === contact.phone.replace(/\D/g, "")) === index);

  return (
    <main className="min-h-screen bg-[#050a12] text-white">
      {/* CONTRACT VEHICLE MATRIX */}
      <Section id="contract-vehicles" className="py-8 sm:py-12">
          <div className="about-lead-panel p-4 sm:p-8 lg:p-10">
            <div className="max-w-4xl">
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
                Contract Vehicles
              </p>
              <h1 className="mt-3 text-3xl font-black uppercase leading-tight text-white sm:text-5xl">Federal Contract Vehicles</h1>
              <p className="mt-4 text-base text-slate-300">Choose one of the four contract vehicles below. GMTS UEI: {gmtsUei}.</p>
            </div>

            <nav aria-label="Contract vehicle shortcuts" className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {publishedContracts.map(contract => <a key={contract.id} href={`#vehicle-${vehicleOrder(contract.name)}`} className="min-h-12 rounded-md border border-cyan-200/40 p-3 text-sm font-bold text-cyan-100 hover:bg-cyan-200/10">{["GSA MAS","NASA SEWP VI","GSA OASIS+","FAA eFAST"][vehicleOrder(contract.name)]}</a>)}
            </nav>
            {publishedContracts.length ? (
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {publishedContracts.map((contract) => {
                  const verification = getGsaVerification(contract);
                  return (
                  <article key={contract.id} id={`vehicle-${vehicleOrder(contract.name)}`} className="scroll-mt-40 min-w-0 border border-white/10 bg-black/25 p-5 sm:p-6">
                    <dl className="space-y-5 break-words">
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Contract Name</dt>
                        <dd className="mt-2"><h2 className="text-xl font-bold leading-7 text-cyan-100">{contract.name}</h2></dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Contract Number</dt>
                        <dd className="mt-2 text-sm leading-6 text-slate-200">{contract.contractNumber}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Agency</dt>
                        <dd className="mt-2 text-sm leading-6 text-slate-200">{contract.agency}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Period</dt>
                        <dd className="mt-2 text-sm font-semibold leading-6 text-white">{getPublicContractStatus(contract)}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Summary</dt>
                        <dd className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-300">{contract.summary}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Entity &amp; access</dt>
                        <dd className="mt-2 text-sm leading-6 text-slate-200">
                          {verification ? (
                            <>{verification.holder}. <a className="text-cyan-200 underline" href={verification.url} target="_blank" rel="noreferrer">View GSA eLibrary listing</a>.</>
                          ) : "Company-reported pathway. Confirm the applicable holder and prime or subcontract role with the procurement team."}
                        </dd>
                      </div>
                    </dl>
                  </article>
                ); })}
              </div>
            ) : (
              <p className="mt-10 text-base leading-7 text-slate-300">
                Please contact our procurement team for contract information.
              </p>
            )}
          </div>
      </Section>

      {/* ACTIVE PRIME CONTRACTS */}
      <Section id="active-prime-contracts" className="py-8 sm:py-12">
        <div className="about-overview-panel p-5 sm:p-8 lg:p-10">
          <h2 className="text-2xl font-black uppercase tracking-wide text-cyan-100 sm:text-3xl">
            Active Prime Contracts
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {agencyExperience.map((agency) => (
              <span
                key={agency}
                className="border border-white/10 bg-black/25 px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-slate-200"
              >
                {agency}
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* SOCIAL ECONOMIC CATEGORIES */}
      <Section id="social-economic-categories" className="py-8 sm:py-12">
        <div className="about-overview-panel p-5 sm:p-8 lg:p-10">
          <h2 className="text-2xl font-black uppercase tracking-wide text-cyan-100 sm:text-3xl">
            Social Economic Categories
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {procurementSignals.map((signal) => (
              <span
                key={signal}
                className="border border-white/10 bg-black/25 px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-slate-200"
              >
                {signal}
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* SUPPORT AREAS */}
      <Section className="py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Reveal variant="angleLeft">
            <div className="relative">
              <div aria-hidden className="about-title-rail" />
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
                Acquisition Support
              </p>

              <h2 className="mt-4 text-5xl font-black uppercase leading-[0.95] text-white sm:text-6xl">
                Built for agencies and partners that need a clear route to
                support.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.05} variant="tiltRight">
            <div className="about-overview-panel relative p-8 sm:p-10">
              <p className="text-lg leading-8 text-slate-300">
                Procurement information helps government stakeholders and
                partner organizations understand small-business access, scope,
                points of contact, and alignment with mission-focused
                technology needs.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {supportAreas.map((area) => (
                  <span
                    key={area}
                    className="border border-cyan-200/20 bg-cyan-200/[0.03] px-4 py-3 text-center text-xs font-bold uppercase tracking-[0.16em] text-cyan-100"
                  >
                    {area}
                  </span>
                ))}
              </div>

            </div>
          </Reveal>
        </div>
      </Section>

      {/* PAST CLIENTS */}
      <Section className="py-20 lg:py-28">
        <Reveal variant="tiltRight">
          <div className="about-overview-panel p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
              Reported GMTS Client Experience
            </p>

            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
              <h2 className="mt-3 text-5xl font-black uppercase leading-[0.95] text-white sm:text-6xl">
                Experience across public and mission environments.
              </h2>

              <p className="text-lg leading-8 text-slate-300">
                These examples are reported by the procurement team as GMTS experience, with final entity attribution pending confirmation. Confirm the performing entity, prime or subcontract role, and contract-specific past performance before relying on these examples for qualification.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {pastClients.map((client) => (
                <span
                  key={client}
                  className="border border-white/10 bg-black/25 px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-slate-200"
                >
                  {client}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* PROCUREMENT CONTACTS */}
      <Section className="py-20 lg:py-28">
        <Reveal>
          <div className="about-lead-panel p-8 sm:p-12">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
              Procurement Contacts
            </p>

            <h2 className="mt-3 text-5xl font-black uppercase leading-[0.95] text-white sm:text-6xl">
              Direct contacts for teaming and bid conversations.
            </h2>

            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {procurementContacts.map((contact) => (
                <article
                  key={contact.email}
                  className="border border-cyan-200/15 bg-black/25 p-6"
                >
                  <h3 className="text-3xl font-black uppercase leading-tight text-white">
                    {contact.name}
                  </h3>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">
                    {contact.title}
                  </p>

                  <div className="mt-5 grid gap-3 text-sm text-slate-300">
                    <p className="flex items-center gap-3 break-words">
                      <Mail className="shrink-0 text-cyan-300" size={16} />
                      {contact.email}
                    </p>
                    <p className="flex items-center gap-3">
                      <Phone className="shrink-0 text-cyan-300" size={16} />
                      {contact.phone}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

    </main>
  );
}
