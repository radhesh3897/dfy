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
      "Produce Meta, Google and LinkedIn ads that match your target market. Use CRM data to establish which leads are appropriate.",
  },
  {
    title: "Web pages",
    description:
      "Develop snappy web pages that highlight your proposition, address customer concerns and correctly route leads.",
  },
  {
    title: "Lead qualification",
    description:
      "Use forms, qualification rules and redirection to recognise appropriate leads and then sales can follow up.",
  },
  {
    title: "CRM",
    description:
      "Log a lead’s development, origin and quality within CRM to ascertain which media are producing good quality leads.",
  },
  {
    title: "Nurture",
    description:
      "Use WhatsApp, email and SMS to further engage leads according to their market suitability, preparedness to buy and in line with your team’s response speed.",
  },
  {
    title: "Sales intelligence",
    description:
      "Use information learnt by the sales team to refine media, web pages and lead qualification.",
  },
];

const audiences = ["EdTech", "SaaS", "Coaching", "B2B services", "Training institutes", "Finance and Services"];

const process = [
  {
    title: "Analyse",
    description:
      "Trace a customer’s journey from initial media engagement to CRM. Assess areas for enhancement regarding lead quality, tracking and nurturing.",
  },
  {
    title: "Build",
    description:
      "Construct media, web pages, qualification rules and CRM attributes to create the desired leads.",
  },
  {
    title: "Deploy",
    description:
      "Run media campaigns with specific targeting, source tracking and enquiry routing that is relevant to your proposition and sales process.",
  },
  {
    title: "Optimise",
    description:
      "Further refine media, web pages, lead qualification and nurture utilising sales insights and funnel analysis. Budget can again be re-allocated.",
  },
];

const faqs = [
  {
    question: "What does a B2B lead generation agency do?",
    answer:
      "A strong B2B lead generation agency builds the system that creates, qualifies, tracks, and improves demand. For DFY, that includes paid ads, landing pages, CRM setup, nurture flows, and sales feedback loops.",
  },
  {
    question: "Is DFY purely B2B focused?",
    answer:
      "DFY is focused on B2B and service-based businesses where enquiry quality, sales readiness, and follow-up matter. This includes EdTech, SaaS, coaching, training, finance, and B2B services.",
  },
  {
    question: "Can DFY enhance current media?",
    answer:
      "Yes. We can review live or recent campaigns, diagnose where lead quality is breaking down, and improve the pieces that matter before rebuilding anything unnecessary.",
  },
  {
    question: "Which media does DFY utilise?",
    answer:
      "DFY can work across Meta Ads, Google Ads, and LinkedIn Ads. Channel choice depends on buyer intent, offer, budget, market maturity, and follow-up capacity.",
  },
  {
    question: "Do you give any lead or sales guarantees?",
    answer:
      "No. DFY does not promise guaranteed results. The work is focused on building a better acquisition system and improving decisions with cleaner data and lead quality feedback.",
  },
];

const heroProofCopy = {
  label: "Solution",
  title: "Quality leads",
  text: "Combine paid media and CRM with lead nurturing and sales dialogue.",
  items: [
    { label: "Quality", title: "Targeted sales dialogue", text: "Customise lead qualification to the customers best suited to your sales team." },
    { label: "Sales Intelligence", title: "Refine media strategy", text: "Utilise sales dialogue to refine media and landing page performance." },
    { label: "Analysis", title: "Understand customer acquisition costs", text: "Using media and CRM data, analyse which media produce good quality leads and calculate the cost of acquiring customers." },
  ],
};

const relianceExample = {
  eyebrow: "Case Study",
  title: "Reliance Animation – 14x ROAS",
  summary:
    "Reliance Animation saw 2,645 paid media clicks and more than 100 enrolment leads from their Google and Meta Ads in just one month. The campaign went on to achieve revenue of ₹14.5L having only spent ₹1L on advertising.",
  metrics: [
    { value: "≈14x", label: "Ad ROAS" },
    { value: "₹14.5L", label: "Revenue from ₹1L in ad spend" },
    { value: "100+", label: "Enrolment leads" },
  ],
  linkLabel: "Explore the Reliance Animation case study",
  imageAlt: "Reliance Animation's Meta and Google Ads dashboards for their enrolment campaign",
};

const marchToJuneResults = [
  { metric: "Enquiries", result: "372" },
  { metric: "Qualification rate", result: "72%" },
  { metric: "Sales calls", result: "103" },
  { metric: "Clients onboarded", result: "17" },
  { metric: "Average monthly retainer", result: "₹47,000" },
];

const weeklyReportStages = [
  { stage: "Enquiries", count: 100, definition: "Total unique leads from the media campaigns being analysed." },
  { stage: "Qualified leads", count: 35, definition: "Leads that match the target market and have successfully passed agreed qualification rules." },
  { stage: "Appointments", count: 20, definition: "Qualified leads that have an appointment. Monitor attendance at appointments too." },
  { stage: "Sales prospects", count: 8, definition: "Leads recognised by sales as live prospects within CRM." },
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
            <p className="eyebrow eyebrow-default">B2B Lead Generation</p>
            <h1>Convert B2B leads into sales dialogue</h1>
            <p className="b2b-hero-intro">
              Done For You (DFY) helps B2B and service businesses in India generate and qualify leads through paid campaigns. We track which enquiries turn into sales calls and opportunities in your CRM.
            </p>
            <div className="b2b-actions">
              <Link href="/#free-audit-form" className="b2b-button">Book a Call</Link>
              <Link href="/results" className="b2b-button b2b-button-light">View Performance</Link>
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
        title="Why doesn’t enhanced B2B lead generation always provide good value?"
        intro="Although extra leads can be acquired, if there is poor cohesion between them and the sales dialogue continues to be under-effective then lead quality can suffer. Low quality leads are not favourable for sales. Marketing must integrate media, web pages and CRM along with post-enquiry procedures in order to analyse which media are producing good quality leads."
      >
        <ol className="b2b-cards b2b-three">
          <li>
            <h3>Greater leads but sub-standard sales dialogue</h3>
            <p>Ads can be configured to encourage quick form completion but this can result in leads which are not representative of your target market.</p>
          </li>
          <li>
            <h3>Web pages attract attention but do not filter leads</h3>
            <p>Sales have limited information about lead suitability if a form is used solely for contact information gathering.</p>
          </li>
          <li>
            <h3>CRM does not inform media strategy</h3>
            <p>Without knowledge of where leads are coming from, how well they have been qualified and the associated sales success, it can be difficult to determine which media campaigns should receive greater investment.</p>
          </li>
        </ol>
      </LeadSection>

      <LeadSection
        tone="light"
        eyebrow="Our solution"
        title="How does DFY produce sales-ready leads?"
        intro="DFY integrates paid media, web pages, lead qualification, CRM and sales intelligence."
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
        title="What types of business reap the greatest benefits from DFY’s lead quality-driven B2B lead generation?"
        intro="Those which place importance on good quality sales dialogue and wish to understand which leads develop into such dialogues will particularly benefit."
      >
        <ul className="b2b-audiences">
          {audiences.map((audience) => <li key={audience}>{audience}</li>)}
        </ul>
      </LeadSection>

      <LeadSection
        tone="dark"
        eyebrow="Our process"
        title="How does DFY further enhance B2B lead generation?"
        intro="DFY leverages sales insights, CRM data and funnel analytics to refine media, web pages, lead qualification and nurture. Budget is then re-allocated accordingly. As a planning guide for Indian B2B service sector businesses, use ₹800–₹2,500 per qualified Meta Ads lead and ₹600–₹2,000 per Google Ads enquiry from high-intent B2B searches. Actual expenditure levels vary by media campaign, business sector and mean contract value. We also monitor how many leads are converted into sales dialogue."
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
        id="march-to-june-results"
        title="How does DFY track qualified leads and sales opportunities?"
        intro="We record where each enquiry came from and whether it met the criteria agreed with your sales team. We track sales calls and opportunities as separate stages in the CRM, so you can see which campaigns produce leads that move forward."
      >
        <div className="b2b-report">
          <table>
            <caption>DFY results from March to June</caption>
            <thead>
              <tr>
                <th scope="col">Metric</th>
                <th scope="col">Result</th>
              </tr>
            </thead>
            <tbody>
              {marchToJuneResults.map(({ metric, result }) => (
                <tr key={metric}>
                  <th scope="row">{metric}</th>
                  <td>{result}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            See how we set up{" "}
            <Link href="/services/crm-tracking-nurture" className="b2b-text-link">
              CRM and lead tracking
            </Link>.
          </p>
        </div>
      </LeadSection>

      <LeadSection
        id="weekly-lead-generation-report"
        tone="light"
        title="What to include in a weekly B2B lead generation performance report?"
        intro="For each media type or campaign, provide details of expenditure, leads, qualified leads, appointments and sales prospects. Ensure the same set of leads are analysed at each report stage. Include information on CRM follow-up duration so that reports can be effectively compared from week to week."
      >
        <div className="b2b-report">
          <table>
            <caption>
              Example report for a week involving ad expenditure of ₹20,000 and a 30 day CRM follow-up period.
            </caption>
            <thead>
              <tr>
                <th scope="col">Stage</th>
                <th scope="col">Number</th>
                <th scope="col">Description</th>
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
            Within this instance, each enquiry had cost ₹200 and each qualified lead had cost around ₹571. Evaluate both these costs and the sales prospect numbers for differing campaigns to inform future budget allocation.
          </p>
          <p>
            Refer to our{" "}
            <Link href="/resources/blog/b2b-lead-generation-benchmarks-india" className="b2b-text-link">
              B2B lead generation benchmarking guide
            </Link>{" "}for assistance in establishing a baseline.
          </p>
        </div>
      </LeadSection>

      <LeadSection
        eyebrow="FAQ"
        title="What commonly do B2B businesses wish to know about DFY?"
        intro="Typically, B2B businesses want to know if DFY is appropriate for them, which media DFY will use, how DFY will enhance media and how lead quality will be analysed."
      >
        <FAQ faqs={faqs} />
      </LeadSection>

      <LeadSection
        eyebrow="Next Steps"
        title="How can you analyse your B2B lead generation?"
        intro="A lead quality review allows you to establish where your present funnel is failing to attract suitable leads and enables you to prioritise areas for improvement."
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
