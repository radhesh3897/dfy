import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { CaseStudyHighlight } from "@/components/CaseStudyHighlight";
import "./b2b-lead.css";

export const metadata: Metadata = pageMetadata({
  title: "B2B Lead Generation Company for Qualified Leads",
  description:
    "A B2B lead generation agency building paid ad campaigns, landing pages, lead qualification, CRM setup, nurture flows, and sales feedback loops.",
  path: "/b2b-lead-generation-agency",
});

const buildItems = [
  {
    title: "Paid media",
    description:
      "Create Meta, Google and LinkedIn campaigns around your ideal customer profile and use CRM data to assess which leads fit.",
  },
  {
    title: "Web pages",
    description:
      "Build concise pages that explain the offer, answer buyer concerns and direct suitable enquiries to the right next step.",
  },
  {
    title: "Lead qualification",
    description:
      "Use form questions, qualification criteria and routing to identify suitable enquiries before sales follows up.",
  },
  {
    title: "CRM",
    description:
      "Record lead progression, source and quality in the CRM to see which media generate qualified leads.",
  },
  {
    title: "Nurturing",
    description:
      "Follow up through WhatsApp, email and SMS based on buyer fit, readiness and your team’s response times.",
  },
  {
    title: "Sales intelligence",
    description:
      "Apply what the sales team learns to improve campaigns, landing pages and lead qualification.",
  },
];

const audiences = ["EdTech", "SaaS", "Coaching", "B2B services", "Training institutes", "Finance and services"];

const process = [
  {
    title: "Analyse",
    description:
      "Review the buyer journey from the first ad interaction to the CRM. Identify where lead quality, tracking or follow-up can improve.",
  },
  {
    title: "Build",
    description:
      "Build campaigns, pages, qualification criteria and CRM fields for the leads you want to generate.",
  },
  {
    title: "Deploy",
    description:
      "Launch campaigns with focused targeting, source tracking and a path to enquiry that fits the offer and sales process.",
  },
  {
    title: "Optimise",
    description:
      "Use sales feedback and funnel data to improve campaigns, pages, qualification and follow-up, and to reallocate budget.",
  },
];

const faqs = [
  {
    question: "What does a B2B lead generation agency do?",
    answer:
      "A strong B2B lead generation agency builds the system that creates, qualifies, tracks, and improves demand. For DFY, that includes paid ads, landing pages, CRM setup, nurture flows, and sales feedback loops.",
  },
  {
    question: "Is your scope solely B2B?",
    answer:
      "DFY is focused on B2B and service-based businesses where enquiry quality, sales readiness, and follow-up matter. This includes EdTech, SaaS, coaching, training, finance, and B2B services.",
  },
  {
    question: "Can you optimise existing media?",
    answer:
      "Yes. We can review live or recent campaigns, diagnose where lead quality is breaking down, and improve the pieces that matter before rebuilding anything unnecessary.",
  },
  {
    question: "Which media types do you work with?",
    answer:
      "DFY can work across Meta Ads, Google Ads, and LinkedIn Ads. Channel choice depends on buyer intent, offer, budget, market maturity, and follow-up capacity.",
  },
  {
    question: "Do you offer guarantees on leads or sales?",
    answer:
      "No. DFY does not promise guaranteed results. The work is focused on building a better acquisition system and improving decisions with cleaner data and lead quality feedback.",
  },
];

const heroProofCopy = {
  label: "Solution",
  title: "Good quality leads",
  text: "Connect paid media and CRM data with lead nurturing and sales conversations.",
  items: [
    { label: "Quality", title: "Good sales conversations", text: "Tailor lead qualification to the customers your sales team is best placed to help." },
    { label: "Sales intelligence", title: "Shape the media mix", text: "Use sales conversations to improve campaign and landing page performance." },
    { label: "Analysis", title: "Clear customer acquisition cost", text: "Connect media and CRM data to see which campaigns generate qualified leads and what it costs to win customers." },
  ],
};

const relianceExample = {
  eyebrow: "Case study",
  title: "Reliance Animation – ₹1L in, ₹14.5L out (14x ROAS)",
  summary:
    "Within one month, Reliance Animation recorded 2,645 paid clicks and 100+ enrolment leads from Google and Meta. The campaign generated ₹14.5L in revenue on ₹1L of ad spend.",
  metrics: [
    { value: "≈14x", label: "Return on ad spend" },
    { value: "₹14.5L", label: "Revenue from ₹1L in ad spend" },
    { value: "100+", label: "Enrolment leads" },
  ],
  linkLabel: "Review the Reliance Animation case study",
  imageAlt: "Reliance Animation’s Meta and Google Ads dashboards for its enrolment campaign",
};

const weeklyReportStages = [
  { stage: "Enquiries", count: 100, definition: "Unique enquiries from the campaigns covered by the report." },
  { stage: "Qualified leads", count: 35, definition: "Enquiries that fit the target customer profile and passed the qualification checks agreed with sales." },
  { stage: "Booked appointments", count: 20, definition: "Qualified leads with an appointment booked. Track attended appointments separately." },
  { stage: "Sales opportunities", count: 8, definition: "Leads the sales team accepted as active opportunities in the CRM." },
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
      <section className="b2b-hero">
        <div className="container-wide b2b-hero-grid">
          <div>
            <p className="eyebrow eyebrow-default">B2B lead generation</p>
            <h1>Generate leads your sales team can turn into conversations</h1>
            <p className="b2b-hero-intro">
              We enable B2B and service businesses to attract, qualify, nurture and track leads through to the sales conversation.
            </p>
            <div className="b2b-actions">
              <Link href="/#free-audit-form" className="b2b-button">Book a Call</Link>
              <Link href="/results" className="b2b-button b2b-button-light">See Our Results</Link>
            </div>
          </div>
          <aside className="b2b-hero-proof">
            <header>
              <p className="eyebrow eyebrow-accent">{heroProofCopy.label}</p>
              <h2>{heroProofCopy.title}</h2>
              <p>{heroProofCopy.text}</p>
            </header>
            <div>
              {heroProofCopy.items.map((item) => (
                <article key={item.title}>
                  <p className="eyebrow eyebrow-default">{item.label}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <CaseStudyHighlight slug="reliance-animation" copy={relianceExample} />

      <LeadSection
        eyebrow="Challenge"
        title="Why doesn’t increased B2B lead generation always add value?"
        intro="Whilst additional B2B leads may be generated, if these are poorly aligned and sales dialogues are still ineffective then lead quality becomes an issue. Poor lead quality is unhelpful for sales. Paid media, pages, CRM and post-enquiry processes should all be integrated to allow marketing to analyse which media is driving good leads."
      >
        <ol className="b2b-cards b2b-three">
          <li>
            <h3>More leads, poor sales conversations</h3>
            <p>Campaigns optimised for cheap form fills can attract people who don’t fit the target customer profile.</p>
          </li>
          <li>
            <h3>Pages attract interest without qualifying enquiries</h3>
            <p>A form that captures contact details alone gives sales little information about how suitable an enquiry is.</p>
          </li>
          <li>
            <h3>CRM records don’t support media decisions</h3>
            <p>Without lead source, qualification status and sales outcomes, it’s hard to tell which campaigns deserve more budget.</p>
          </li>
        </ol>
      </LeadSection>

      <LeadSection
        tone="light"
        eyebrow="Our solution"
        title="How does Done For You generate leads that are ready for sales?"
        intro="Done For You brings together paid media, web pages, lead qualification, CRM, nurturing and sales intelligence."
      >
        <ol className="b2b-cards b2b-three">
          {buildItems.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ol>
      </LeadSection>

      <LeadSection
        eyebrow="Best for"
        title="Which businesses benefit most from lead-quality-focused B2B lead generation?"
        intro="This approach is especially useful for businesses that value productive sales conversations and need to know which enquiries turn into them."
      >
        <ul className="b2b-audiences">
          {audiences.map((audience) => <li key={audience}>{audience}</li>)}
        </ul>
      </LeadSection>

      <LeadSection
        tone="dark"
        eyebrow="Process"
        title="How does DFY optimise ongoing B2B lead generation?"
        intro="DFY uses sales feedback, CRM records and funnel data to improve campaigns, pages, qualification and nurturing. We reallocate budget based on results. For planning, illustrative ranges for Indian B2B services are ₹800–₹2,500 per qualified Meta Ads lead and ₹600–₹2,000 per Google Ads enquiry on high-intent B2B searches. Actual costs depend on the campaign, industry and average deal value. We also track how many leads become sales conversations."
      >
        <ol className="b2b-cards b2b-four">
          {process.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ol>
      </LeadSection>

      <LeadSection
        id="weekly-lead-generation-report"
        tone="light"
        title="What should a weekly B2B lead generation report include?"
        intro="For each channel or campaign, report spend, enquiries, qualified leads, booked appointments and sales opportunities. Use the same group of leads at every stage and note the CRM follow-up period so you can compare weeks fairly."
      >
        <div className="b2b-report">
          <table>
            <caption>
              Sample report for a week with ₹20,000 in ad spend and 30 days of CRM follow-up
            </caption>
            <thead>
              <tr>
                <th scope="col">Stage</th>
                <th scope="col">Quantity</th>
                <th scope="col">Definition</th>
              </tr>
            </thead>
            <tbody>
              {weeklyReportStages.map(({ stage, count, definition }) => (
                <tr key={stage}>
                  <th scope="row">{stage}</th>
                  <td>{count}</td>
                  <td>{definition}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            In this example, each enquiry cost ₹200 and each qualified lead cost about ₹571. Compare those costs and the number of sales opportunities across campaigns before moving budget.
          </p>
          <p>
            For help setting a baseline, see our{" "}
            <Link href="/resources/blog/b2b-lead-generation-benchmarks-india" className="b2b-text-link">
              B2B lead generation benchmarks guide
            </Link>.
          </p>
        </div>
      </LeadSection>

      <LeadSection
        eyebrow="FAQ"
        title="What do B2B businesses usually ask before working with DFY?"
        intro="B2B teams usually ask whether DFY is a good fit, which channels it will use, how it will improve campaigns, and how it measures lead quality."
      >
        <FAQ faqs={faqs} />
      </LeadSection>

      <LeadSection
        eyebrow="Next steps"
        title="How can you analyse your B2B lead generation?"
        intro="A lead quality review shows where your current funnel loses suitable enquiries and what to improve first."
        tone="dark"
      >
        <Link href="/#free-audit-form" className="b2b-button b2b-button-light">Book a Call</Link>
      </LeadSection>
    </>
  );
}

function LeadSection({
  id,
  eyebrow,
  title,
  intro,
  tone,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
  children: ReactNode;
}) {
  return (
    <section id={id} className="b2b-section" data-tone={tone}>
      <div className="container-wide">
        <header>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
