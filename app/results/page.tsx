import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { ProofStrip } from "@/components/ProofStrip";
import { Section } from "@/components/Section";
import { caseStudies } from "@/data/caseStudies";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Results and Case Studies",
  description:
    "Real Done For You results: a Shark Tank India fitness brand at 3.8x ROAS, NMIMS online MBA ad creative, and 14x ROAS on EdTech enrolment leads.",
  path: "/results",
  keywords: [
    "done for you results",
    "meta ads case study india",
    "lead generation case studies india",
    "google ads roas case study",
    "performance marketing results",
  ],
});

const aggregateStats = [
  { value: "3 - 4 X", label: "ROI achieved in months" },
  { value: "30 +", label: "Number of brands worked with" },
  { value: "90%", label: "Repeatable results" },
  { value: "40%", label: "Reduced cost per lead" },
];

const featured = caseStudies.find((study) => study.slug === "hobfit");
const rest = caseStudies.filter((study) => study.slug !== featured?.slug);

const featuredMetrics = [
  { value: "3.8X", label: "ROAS" },
  { value: ">Rs28L", label: "Profits" },
  { value: ">Rs15L", label: "Advertising costs" },
];

const cardCopy: Partial<Record<string, { title: string; sector?: string; metric?: string; summary: string }>> = {
  nmims: {
    title: "NMIMS – Online MBA",
    summary:
      "Career development and application were the key themes of a clients online MBA advertising. Feedback indicated that the resulting leads were higher quality and there was improved control over spending and assessment of revenue generation.",
  },
  talentz: {
    title: "TalentZ",
    sector: "International recruitment lead generation",
    metric: "Qualified leads rose to 63% (from 23%) and achieved a 4.8x ROI.",
    summary:
      "New international recruits automatically entered a common tracking system as TalentZ converted 23% qualified leads to 63%, achieving a 4.8x ROI.",
  },
  "reliance-animation": {
    title: "Reliance Animation",
    metric: "Rs1L to Rs14.5L (14x ROAS)",
    summary:
      "In just one month, a combination of Google and Meta advertising generated 2,645 paid impressions and 100+ quality leads, achieving almost 14x ROI on ad spend.",
  },
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Done For You case studies",
  itemListElement: caseStudies.map((study, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: absoluteUrl(`/results/${study.slug}`),
    name: study.title,
  })),
};

export default function ResultsPage() {
  return (
    <>
      <JsonLd data={webPageSchema("/results", "Results and Case Studies", "Real Done For You client results and case studies with verified ad-account proof.")} />
      <JsonLd data={itemListSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Results", path: "/results" },
        ])}
      />

      <section className="bg-[#fbfbf8] py-16 text-[#050505] sm:py-20">
        <div className="container-wide grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center">
          <div>
            <h1 className="text-[clamp(2.6rem,6.5vw,5rem)] font-black leading-[0.98] tracking-[-0.05em]">
              Proven ad results:
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#465163] sm:text-xl">
              From a Shark Tank India health brand through to EdTech and international recruitment we convert advertising into a great sales pipeline. All of the data shown is from actual Done For You client accounts.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/free-audit" variant="primary">Book A Call</ButtonLink>
              <ButtonLink href="/b2b-lead-generation-agency" variant="secondary">Services</ButtonLink>
            </div>
          </div>
          <aside className="rounded-[18px] border border-[#CDEECD] bg-white p-6 shadow-[0_22px_70px_rgba(22,78,80,0.08)]">
            <p className="text-sm font-black uppercase tracking-[0.16em] text-[#164E50]">Data snapshot</p>
            <div className="mt-5 grid grid-cols-2 gap-4">
              {aggregateStats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-black tracking-[-0.04em] text-[#164E50]">{stat.value}</p>
                  <p className="mt-1 text-xs leading-5 text-[#465163]">{stat.label}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {featured ? (
        <section className="bg-[#0e3d3f] py-16 text-white sm:py-20">
          <div className="container-wide grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center">
            <div>
              <span className="inline-flex rounded-full bg-[#88DE7B] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#164E50]">
                {featured.badge}
              </span>
              <h2 className="mt-6 text-[clamp(2.1rem,5vw,3.4rem)] font-black leading-[1.04] tracking-[-0.04em]">
                Hobfit - 3.8X ROAS and profits in excess of Rs28L using Meta Ads
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-white/75">
                Following conversional focussed optimisation a health brand was able to achieve a 3.8x ROAS from Meta Ads.
              </p>
              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                {featuredMetrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="text-3xl font-black tracking-[-0.04em] text-[#88DE7B]">{metric.value}</p>
                    <p className="mt-1 text-sm leading-5 text-white/70">{metric.label}</p>
                  </div>
                ))}
              </div>
              <ButtonLink href={`/results/${featured.slug}`} variant="light" className="mt-8 rounded-md">
                Find out more about Hobfit
              </ButtonLink>
            </div>
            <div className="overflow-hidden rounded-[18px] border border-white/10 bg-white/[0.04] p-3">
              <Image
                src={featured.heroImage.src}
                alt={featured.heroImage.alt}
                width={1200}
                height={750}
                className="h-auto w-full rounded-[12px]"
                priority
              />
            </div>
          </div>
        </section>
      ) : null}

      <Section tone="white" eyebrow="Case studies" title="Further sectoral success">
        <div className="grid gap-5 md:grid-cols-3">
          {rest.map((study) => {
            const copy = cardCopy[study.slug];
            const metric = copy ? copy.metric : study.cardMetric;
            return (
              <Link
                key={study.slug}
                href={`/results/${study.slug}`}
                className="group flex flex-col rounded-sm border border-[#050505]/12 bg-white p-6 shadow-[0_18px_45px_rgba(5,5,5,0.06)] transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(5,5,5,0.09)]"
              >
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#164E50]">{copy?.sector ?? study.sector}</p>
                <h3 className="mt-4 text-2xl font-black leading-tight tracking-[-0.02em]">{copy?.title ?? study.brand}</h3>
                {metric && <p className="mt-3 text-sm font-semibold text-[#164E50]">{metric}</p>}
                <p className="mt-3 text-sm leading-6 text-[#4b4b4b]">{copy?.summary ?? study.summary}</p>
                <span className="mt-auto inline-flex pt-6 text-sm font-black text-[#164E50] transition group-hover:text-[#050505]">
                  View case study
                </span>
              </Link>
            );
          })}
        </div>
      </Section>

      <ProofStrip heading={<>WORKED WITH OVER <span className="text-[#2a7d26]">100</span> GLOBAL BRANDS</>} />

      <CTASection
        eyebrow="Next"
        title="Would you like similar results?"
        text="We can analyse your advertising, web page, tracking and CRM and nurture procedures to identify areas for improvement."
        buttonLabel="Book A Call"
        buttonHref="/free-audit"
      />
    </>
  );
}
