"use client";

import { useMemo, useState } from "react";

type Job = {
  id: string;
  title: string;
  location: string;
  jobType: string;
  employmentType: string;
  applyUrl: string | null;
  description: string;
};

type CareersClientProps = {
  jobs: Job[];
};

export function CareersClient({ jobs }: CareersClientProps) {
  const [search, setSearch] = useState("");
  const [jobType, setJobType] = useState("all");
  const [location, setLocation] = useState("all");

  const jobTypes = Array.from(new Set(jobs.map((job) => job.jobType)));
  const locations = Array.from(new Set(jobs.map((job) => job.location)));

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch = `${job.title} ${job.description}`.toLowerCase().includes(search.toLowerCase());
      const matchesType = jobType === "all" || job.jobType === jobType;
      const matchesLocation = location === "all" || job.location === location;
      return matchesSearch && matchesType && matchesLocation;
    });
  }, [jobs, location, jobType, search]);

  return (
    <div className="space-y-5">
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-[#f7f8f6] p-4 sm:grid-cols-3">
        <label className="grid gap-2 text-sm font-semibold text-slate-800">
          Job type
          <select
            className="min-w-0 rounded-md border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-200"
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
          >
            <option value="all">All job types</option>
            {jobTypes.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-800">
          Location
          <select
            className="min-w-0 rounded-md border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-200"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="all">All locations</option>
            {locations.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-semibold text-slate-800">
          Search roles
          <input
            type="search"
            className="min-w-0 rounded-md border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-teal-700 focus:ring-2 focus:ring-teal-200"
            placeholder="Role or keyword"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>
      <p className="text-sm text-slate-600" role="status" aria-live="polite">{filteredJobs.length} {filteredJobs.length === 1 ? "role" : "roles"} found</p>
      {filteredJobs.length === 0 ? (
        <p className="rounded-lg border border-slate-200 p-6 text-center text-slate-600">No jobs match your filters right now.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredJobs.map((job) => (
            <article key={job.id} className="min-w-0 rounded-xl border border-slate-200 p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">Open role</p>
              <h3 className="mt-3 break-words font-sans text-xl font-bold tracking-normal text-slate-900">{job.title}</h3>
              <p className="mt-3 break-words text-sm text-slate-600">{job.location} / {job.employmentType} / {job.jobType}</p>
              <p className="mt-4 whitespace-pre-line break-words text-sm leading-6 text-slate-600">{job.description}</p>
              {job.applyUrl && /^https?:\/\//i.test(job.applyUrl) ? (
                <a href={job.applyUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center rounded-md bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800">Apply now <span className="sr-only"> for {job.title} (opens in a new tab)</span></a>
              ) : (
                <a href="/contact" className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-teal-800 underline underline-offset-4">Contact GMTS for application details</a>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
