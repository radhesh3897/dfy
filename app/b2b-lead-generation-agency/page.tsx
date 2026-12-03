import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { FAQ } from "@/components/FAQ";
import { Hero } from "@/components/Hero";
import { HeroProofCards } from "@/components/HeroProofCards";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { CaseStudyHighlight } from "@/components/CaseStudyHighlight";

export const metadata: Metadata = pageMetadata({
  title: "B2B Lead Generation Company for Qualified Leads",
  description:
    "A B2B lead generation agency building paid ad campaigns, landing pages, lead qualification, CRM setup, nurture flows, and sales feedback loops.",
  path: "/b2b-lead-generation-agency",
});

const buildItems = [
  {
    title: "Paid advertising",
    description:
      "Meta, Google and LinkedIn advertising, created to align to ideal buyers, ICP and CRM.",
  },
  {
    title: "Pages",
    description:
      "Pages which succinctly present an offer, stimulate interest, address concerns and direct suitable enquiries.",
  },
  {
    title: "Lead qualification",
    description:
      "Questions, criteria and diversion procedures which pre-empt and avoid unsuitable dialogues reaching sales.",
  },
  {
    title: "CRM",
    description:
      "Lead progression, media and quality information within CRM to recognise which media is driving valuable leads.",
  },
  {
    title: "Nurturing",
    description:
      "WhatsApp, email and SMS re-engagement programmes, shaped around buyer sales suitability and sales responsiveness.",
  },
  {
    title: "Sales insights",
    description:
      "An ongoing method of using sales insights to enhance media, creative, pages and qualification.",
  },
];

const audiences = ["EdTech", "SaaS", "Coaching", "B2B services", "Training institutes", "Finance/Service"];

const process = [
  {
    title: "Analyse",
    description:
      "Review the buyer journey from initial media engagement through to CRM. Establish where issues lie in relation to lead quality, tracking or re-engagement.",
  },
  {
    title: "Develop",
    description:
      "Produce media, pages, qualification criteria and CRM information to further refine your lead generation.",
  },
  {
    title: "Launch",
    description:
      "Initiate media campaigns with improved focus, media tracking and conversion routes which are suited to both offer and sales procedure.",
  },
  {
    title: "Refine",
    description:
      "Utilise sales insights and funnel analysis to refine media, creative, qualification, re-engagement and budgets.",
  },
];

const faqs = [
  {
    question: "What does a B2B lead generation agency do?",
    answer:
      "A strong B2B lead generation agency builds the system that creates, qualifies, tracks, and improves demand. For DFY, that includes paid ads, landing pages, CRM setup, nurture flows, and sales feedback loops.",
  },
  {
    question: "Is your remit limited to B2B businesses?",
    answer:
      "DFY is focused on B2B and service-based businesses where enquiry quality, sales readiness, and follow-up matter. This includes EdTech, SaaS, coaching, training, finance, and B2B services.",
  },
  {
    question: "Can you refine current media?",
    answer:
      "Yes. We can review live or recent campaigns, diagnose where lead quality is breaking down, and improve the pieces that matter before rebuilding anything unnecessary.",
  },
  {
    question: "Which media channels do you handle?",
    answer:
      "DFY can work across Meta Ads, Google Ads, and LinkedIn Ads. Channel choice depends on buyer intent, offer, budget, market maturity, and follow-up capacity.",
  },
  {
    question: "Do you provide assurances relating to leads and/or sales?",
    answer:
      "No. DFY does not promise guaranteed results. The work is focused on building a better acquisition system and improving decisions with cleaner data and lead quality feedback.",
  },
];

const heroProofCopy = {
  label: "Solution",
  title: "Good leads",
  text: "A more direct link between paid advertising and CRM, along with nurturing and sales dialogue.",
  items: [
    { label: "Lead quality", title: "Effective dialogues", text: "Fine tune to align with ideal buyers and ensure sales suitability." },
    { label: "Sales insights", title: "Informing media strategy", text: "Converting sales dialogue to improve campaigns and pages." },
    { label: "Analysis", title: "Transparent CAC", text: "Link media and CRM to understand which media is generating good leads." },
  ],
};

const relianceExample = {
  eyebrow: "Client example",
  title: "Reliance Animation – ₹1L in, ₹14.5L out (14x ROAS)",
  summary:
    "In one month Reliance produced 2,645 paid clicks and 100+ enrolment leads from their Google and Meta advertising. This delivered nearly 14x ad investment return.",
  metrics: [
    { value: "≈14x", label: "Ad investment return" },
    { value: "₹14.5L", label: "Revenue for a ₹1L spend" },
    { value: "100+", label: "Enrolment leads" },
  ],
  linkLabel: "Review the Reliance Animation example",
  imageAlt: "Reliance Animation Meta and Google Ads dashboards showing the 14x ROAS (revenue of ₹14.5L from a ₹1L spend)",
};

const weeklyReportStages = [
  { stage: "Enquiries", count: 100, definition: "Unique enquiries from the campaigns included in the report." },
  { stage: "Qualified leads", count: 35, definition: "Enquiries that met the buyer profile and qualification criteria agreed with sales." },
  { stage: "Booked calls", count: 20, definition: "Qualified leads with a call scheduled. Record attended calls separately." },
  { stage: "Sales opportunities", count: 8, definition: "Leads that sales accepted as active opportunities in the CRM." },
];

export default function B2BLeadGenerationAgencyPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema(
          "/b2b-lead-generation-agency",
          "B2B Lead Generation Agency",
          "B2B lead generation page for Done For You.",
        )}
      />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "B2B Lead Generation Agency", path: "/b2b-lead-generation-agency" },
        ])}
      />
      <JsonLd
        data={serviceSchema({
          name: "B2B Lead Generation Agency",
          description:
            "Paid acquisition, landing pages, CRM setup, nurture, and sales feedback loops for B2B and service businesses.",
          path: "/b2b-lead-generation-agency",
          serviceType: "B2B lead generation",
        })}
      />
      <Hero
        eyebrow="B2B lead generation"
        title="Lead generation for effective sales dialogue."
        subtitle="We assist B2B and service organisations to establish lead generation solutions which attract, qualify, nurture and monitor leads from initial engagement to sales dialogue."
        primaryCta={{ label: "Book a Call", href: "/#free-audit-form" }}
        secondaryCta={{ label: "View Our Results", href: "/results" }}
      >
        <HeroProofCards copy={heroProofCopy} />
      </Hero>

      <CaseStudyHighlight slug="reliance-animation" copy={relianceExample} />

      <Section
        tone="white"
        eyebrow="Challenge"
        title="Why doesn’t increasing B2B lead numbers always deliver added value?"
        intro="Whilst additional B2B leads may be generated, if these are poorly aligned and sales dialogues are still ineffective then lead quality becomes an issue. Poor lead quality is unhelpful for sales. Paid advertising, pages, CRM and post-enquiry processes should all be integrated to allow marketing to analyse which media is driving good leads."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {[
            "Higher lead volumes but ineffective sales dialogues.",
            "Pages capture attention but fail to assess enquiry suitability.",
            "CRM lacks sufficient detail to inform media strategy.",
          ].map((item, index) => (
            <ServiceCard
              key={item}
              title={item}
              description="Typically occurs when paid media is fine-tuned to maximise low cost conversion rather than to suit ideal buyers."
              index={index}
            />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Our solution"
        title="How does Done For You develop sales-suitable lead generation?"
        intro="Done For You develops sales suitable lead generation by integrating paid advertising, pages, lead qualification, CRM, nurturing and sales insights."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {buildItems.map((item, index) => (
            <ServiceCard key={item.title} {...item} index={index} />
          ))}
        </div>
      </Section>

      <Section
        tone="white"
        eyebrow="Ideal for…"
        title="Which organisations gain most from lead quality driven B2B lead generation?"
        intro="Lead quality driven B2B lead generation is particularly valuable for those where enhanced sales dialogues are more highly valued than low cost form filling."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((audience, index) => (
            <article key={audience} className="rounded-sm border border-[#050505]/12 bg-[#f6f5f1] p-6">
              <p className="text-sm font-black text-[#164E50]">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-10 text-2xl font-black">{audience}</h3>
            </article>
          ))}
        </div>
      </Section>

      <Section
        tone="dark"
        eyebrow="Process"
        title="How does Done For You refine post-launch B2B lead generation?"
        intro="Done For You refines post-launch B2B lead generation by analysing sales insights, CRM and funnel data to refine media choice, creative, lead qualification and re-engagement, plus reallocate budgets. For Indian B2B service firms, the typical cost of a qualified lead via Meta Ads is between ₹800 and ₹2,500 depending on industry and average deal value. For high-intent B2B search terms, Google Ads CPL is typically between ₹600 – 2,000. Rather than analysing CPL, Done For You analyses lead-to-dialogue rates to assess effectiveness."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {process.map((item, index) => (
            <ServiceCard key={item.title} {...item} index={index} dark />
          ))}
        </div>
      </Section>

      <Section
        id="weekly-lead-generation-report"
        tone="light"
        className="scroll-mt-20"
        title="What should a weekly B2B lead generation report include?"
        intro="For each channel or campaign, report spend, enquiries, qualified leads, booked calls, and sales opportunities. Use the same group of leads at every stage and record the follow-up window so you can compare weeks fairly."
      >
        <div className="mx-auto max-w-3xl">
          <table className="w-full table-fixed border-collapse text-left text-sm leading-6 text-[#465163]">
            <caption className="pb-3 text-left font-semibold text-[#164E50]">
              Illustrative report for one week of ₹20,000 ad spend, with 30 days of CRM follow-up
            </caption>
            <thead className="bg-[#EEF8EE] text-[#164E50]">
              <tr>
                <th scope="col" className="w-[29%] p-2 sm:p-3">Stage</th>
                <th scope="col" className="w-[17%] p-2 text-right sm:p-3">Count</th>
                <th scope="col" className="p-2 sm:p-3">What to count</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#CDEECD] bg-white">
              {weeklyReportStages.map(({ stage, count, definition }) => (
                <tr key={stage}>
                  <th scope="row" className="wrap-break-word p-2 align-top font-semibold text-[#164E50] sm:p-3">{stage}</th>
                  <td className="p-2 text-right align-top tabular-nums sm:p-3">{count}</td>
                  <td className="p-2 align-top sm:p-3">{definition}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-base leading-7 text-[#465163]">
            In this example, an enquiry cost ₹200 and a qualified lead cost about ₹571. Compare those costs by campaign alongside the number of sales opportunities before shifting budget.
          </p>
          <p className="mt-3 text-sm leading-6 text-[#465163]">
            For help setting a baseline, see our{" "}
            <Link href="/resources/blog/b2b-lead-generation-benchmarks-india" className="font-semibold text-[#164E50] underline underline-offset-4">
              B2B lead generation benchmarks guide
            </Link>.
          </p>
        </div>
      </Section>

      <Section
        tone="white"
        eyebrow="FAQ"
        title="What generally concerns B2B teams when selecting an agency to work with DFY?"
        intro="Generally, B2B teams wish to understand how well a business aligns with their own, which media channels will be used, how an agency will refine media, and whether there are assurances given. They also want to know how lead quality will be analysed."
      >
        <FAQ faqs={faqs} />
      </Section>

      <CTASection
        eyebrow="Next Steps"
        title="How can you analyse your B2B lead generation?"
        text="A lead quality analysis enables you to practically assess your existing lead generation funnel and determine where refinements are required."
        buttonLabel="Book a Call"
        buttonHref="/#free-audit-form"
      />
    </>
  );
}
