import React from "react";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import type { PrismaClient } from "@prisma/client";

const jobs = [
  { id:"test-1", title:"Technology Specialist", description:"Test description", location:"Bowie, Maryland", jobType:"Full time", employmentType:"Contract", applyUrl:"https://example.test/apply" },
  { id:"test-2", title:"Support Specialist", description:"Second fixture", location:"Remote", jobType:"Part time", employmentType:"Employee", applyUrl:null },
];
const study = {
  id:"test-case", slug:"test-case", title:"Fixture case", summary:"Case summary", challenge:"Reported challenge", solution:"Reported solution", results:"Reported results", highlights:["Highlight"], metrics:["Reported metric"], isPublished:true,
};
const empty = { count:async()=>1,findMany:async()=>[] };
global.prisma = {
  $executeRawUnsafe:async()=>0,
  globalSetting:{count:async()=>1,findFirst:async()=>null},
  job:{count:async()=>2,findMany:async()=>jobs},
  caseStudy:{count:async()=>1,findMany:async()=>[study],findUnique:async()=>study},
  leadershipMember:empty,testimonial:empty,serviceItem:empty,missionPartner:empty,contract:empty,partnershipContact:empty,
} as unknown as PrismaClient;
Object.assign(globalThis,{React});
async function main() {
  const Careers = (await import("../app/(public)/careers/page")).default;
  const listCases = (await import("../app/(public)/case-studies/page")).default;
  const detailModule = await import("../app/(public)/case-studies/[slug]/page");
  const podcasts = (await import("../app/(public)/podcasts-webinars/page")).default;
  const career = renderToStaticMarkup(await Careers());
  assert.match(career,/2 roles/);
  assert.match(career,/Technology Specialist/);
  assert.match(career,/Bowie, Maryland/);
  assert.match(career, /Job type/);
  assert.match(career, /Location/);
  assert.match(career, /Search roles/);
  assert.match(career,/https:\/\/example\.test\/apply/);
  assert.match(career,/Contact GMTS for application details/);
  assert.doesNotMatch(career,/href="#"/);
  const list = renderToStaticMarkup(await listCases());
  assert.match(list,/Fixture case/);
  assert.match(list,/case-studies\/test-case/);
  const args = { params: Promise.resolve({slug:"test-case"}) };
  const detail = renderToStaticMarkup(await detailModule.default(args));
  for(const label of ["Reported challenge","Reported solution","Reported results","Highlight","Reported metric"]) assert.ok(detail.includes(label));
  assert.equal((await detailModule.generateMetadata(args)).title, "Fixture case");
  const podcast = renderToStaticMarkup(podcasts());
  assert.match(podcast,/dates, registration and recordings will be listed when confirmed/i);
  assert.match(podcast,/gmts-capability-statement\.pdf/);
  for (const page of [career,list,detail,podcast]) assert.match(page,/id="main-content"/);
  console.log("Secondary public fixture checks passed: jobs, empty application URL, case list/detail, metadata, podcast resource links.");
}
main().catch(e=>{console.error(e);process.exitCode=1;});
