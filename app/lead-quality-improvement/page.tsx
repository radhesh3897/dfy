import type { Metadata } from "next";
import { ComparisonBlock } from "@/components/ComparisonBlock";
import { CTASection } from "@/components/CTASection";
import { FAQ } from "@/components/FAQ";
import { Hero } from "@/components/Hero";
import { HeroProofCards } from "@/components/HeroProofCards";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const description =
  "Our process helps companies improve their lead quality by enhancing advertising targeting and messaging and then website, CRM and sales processes.";

export const metadata: Metadata = pageMetadata({
  title: "Lead Quality Improvement for Paid Ad Funnels",
  description,
  path: "/lead-quality-improvement",
});

const proofCopy = {
  title: "Process",
  text: "Better progression from advertising to CRM data, nurturing and sales so that leads can effectively be pursued.",
  items: [
    {
      label: "Lead quality",
      title: "Effective leads",
      text: "Tailor leads to ensure ideal relevance, time sensitivity and sales suitability.",
    },
    {
      title: "Sales to media",
      text: "Use sales insight to further enhance media and web pages.",
    },
    {
      label: "Insight",
      title: "Transparent cost per acquisition (CAC)",
      text: "Link data source quality to CRM movement.",
    },
  ],
};

const causes = [
  {
    title: "Over-targeting",
    description: "Too many people are targeted; although they may make an enquiry, these people are not generally likely to make a purchase.",
  },
  {
    title: "Poor advertising messaging",
    description: "Whilst media may prove popular, it fails to establish suitable expectations and does not effectively analyse purpose.",
  },
  {
    title: "Unfiltered leads",
    description: "Although many leads are gathered via a form, these are not sufficiently analysed to assess suitability for sales.",
  },
  {
    title: "Unclear web page purpose",
    description: "Whilst web pages describe a service, they do not effectively differentiate between those seeking to make a purchase and those simply browsing.",
  },
  {
    title: "Inadequate CRM",
    description: "There is no defined flow within CRM, along with a lack of information about lead position, and data source quality.",
  },
  {
    title: "Lack of sales to marketing feedback",
    description: "Marketing is unable to analyse which leads translated into effective sales dialogues and so cannot fully optimise media processes.",
  },
];

const improvements = [
  "ICP",
  "Proposition",
  "Advertising messaging",
  "Qualification",
  "Web page definition",
  "CRM scoring",
  "Sales to marketing feedback",
];

const budgetFaq = {
  question: "What lead quality areas need analysis prior to increasing advertising investment?",
  answer: "Prior to increasing advertising investment, analyse if leads are relevant, if they are pursued by sales and if they translate into good quality dialogues.",
};

const faqs = [
  {
    question: "Can lead quality be enhanced without affecting CPL?",
    answer:
      "Sometimes. In other cases, CPL may rise while the cost per qualified opportunity improves. The goal is to understand the economics beyond the cheapest form fill.",
  },
  {
    question: "Where do lead quality issues commonly originate from?",
    answer:
      "Common causes include broad targeting, weak creative angles, no lead filters, vague landing pages, CRM gaps, and no feedback from the sales team.",
  },
  {
    question: "Is CRM essential in analysing lead quality?",
    answer:
      "CRM visibility helps because it connects campaign source to sales outcome. If access is not available, we can still start with available lead and sales feedback data.",
  },
  {
    question: "Is this process exclusive to advertising funnels?",
    answer:
      "This page is focused on paid acquisition funnels. The audit is most useful when you are already spending on ads and seeing a quality gap.",
  },
  {
    question: "Will DFY redevelop your entire funnel?",
    answer:
      "Not by default. The first step is diagnosing what is broken. Some systems need a rebuild, while others need sharper targeting, qualification, tracking, or follow-up changes.",
  },
];

export default function LeadQualityImprovementPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema(
          "/lead-quality-improvement",
          "Lead Quality Improvement",
          description,
        )}
      />
      <JsonLd data={faqSchema([budgetFaq, ...faqs])} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Lead Quality Improvement", path: "/lead-quality-improvement" },
        ])}
      />
      <JsonLd
        data={serviceSchema({
          name: "Lead Quality Improvement",
          description:
            "Lead quality improvement for paid ad funnels through targeting, creative, landing pages, forms, CRM qualification, and sales feedback.",
          path: "/lead-quality-improvement",
          serviceType: "Lead quality improvement",
        })}
      />
      <Hero
        eyebrow="Lead quality enhancement"
        title="It is possible that both your CPL and lead quality could be sub-optimal."
        subtitle={description}
        primaryCta={{
          label: "Book a call",
          href: "/#free-audit-form",
        }}
        secondaryCta={{
          label: "B2B Lead Generation",
          href: "/b2b-lead-generation-agency",
        }}
      >
        <HeroProofCards copy={proofCopy} />
      </Hero>

      <Section
        tone="white"
        eyebrow="Understanding why lead quality is poor"
        title="Why are leads often not high quality for services businesses from Meta Ads?"
        intro="Poor lead quality can often occur from both over-targeting and a lack of pre-form qualification. Whilst frequently more than one element contributes to poor lead quality, typically issues arise with targeting, advertising messaging, proposition, web page purpose, qualification, CRM and sales processes."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {causes.map((cause, index) => (
            <ServiceCard key={cause.title} {...cause} index={index} />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Analysis"
        title="How do low-cost and qualified leads differ?"
        intro="Low-cost leads result in a reduced CPL but tend not to convert well into good quality sales dialogues. Qualified leads are well suited to a company and are time sensitive and purposeally correct. Although seemingly cost effective through a low CPL, sales teams often end up incurring costs from ineffective sales pursuit."
      >
        <ComparisonBlock
          leftTitle="Low-cost leads"
          rightTitle="Quality leads"
          leftItems={[
            "Uncertain purpose",
            "Poor relevance suitability",
            "High rate of ineffective sales pursuit",
            "Marketing only analyses media based on CPL",
            "Limited understanding of data sources and CRM",
          ]}
          rightItems={[
            "More defined purpose, relevance and decision making environment",
            "Enhanced quality of sales dialogues",
            "Marketing optimises media based on quality of opportunity",
            "Sales to marketing feedback",
          ]}
        />
      </Section>

      <Section
        tone="white"
        eyebrow="DFY’s lead quality enhancement"
        title="How does Done For You boost lead quality from advertising?"
        intro="By optimising ICP, proposition, advertising messaging, web page, qualification, CRM and sales processes, we then increase advertising investment to further enhance lead quality."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {improvements.map((item, index) => (
            <article key={item} className="rounded-sm border border-[#050505]/12 bg-[#f6f5f1] p-6">
              <p className="text-sm font-black text-[#164E50]">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-10 text-2xl font-black leading-tight">{item}</h3>
            </article>
          ))}
        </div>
      </Section>

      <CTASection
        eyebrow="Next steps"
        title="How can you identify areas for lead quality enhancement?"
        text="By analysing the end-to-end process, from advertising messaging to CRM flow, a lead quality audit will highlight areas for development so that you can prioritise improvements."
        buttonLabel="Book a call"
        buttonHref="/#free-audit-form"
      />

      <Section
        tone="white"
        eyebrow="FAQ"
        title={budgetFaq.question}
        intro={budgetFaq.answer}
      >
        <FAQ faqs={faqs} />
      </Section>
    </>
  );
}
