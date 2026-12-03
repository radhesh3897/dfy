import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { ProcessSection, type ProcessSectionCopy } from "@/components/ProcessSection";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const description =
  "An effective approach to identifying and closing funnel holes, designing an effective system and launching well. It also uses sales data to optimise further.";

export const metadata: Metadata = pageMetadata({
  title: "DFY Process",
  description,
  path: "/company/process",
});

const processCopy = {
  eyebrow: "Our process",
  heading: "Clear and supportive; and designed to be agile.",
  bullets: {
    kickoff: ["Campaign audit", "Funnel & tracking", "Sales feedback alignment"],
    strategy: ["ICP & offer", "LeakProof", "Creatives positioning"],
    launch: ["Refurbish campaigns", "Run creative experiments", "Install CAPI insights"],
    management: [
      "Sales feedback received",
      "Optimising customer insights",
      "Continual reduction in cost per acquired customer",
    ],
  },
  visuals: {
    kickoff: { heading: "Onboarding", items: ["Form", "Auditing funnel", "Alignment meeting"] },
    strategy: {
      heading: "Strategy",
      channels: "Marketing channels",
      statuses: ["tracked", "tracked", "Tracked"],
      days: ["30 days", "60 days", "90 days"],
    },
    launch: { status: "tracked", metrics: ["Expenditure", "Insights", "Quality"] },
    management: {
      time: "9.30am",
      summary: "Below is your weekly summary.",
      highlightsHeading: "Key points:",
      highlights: [
        "Auditing concluded",
        "Knowledge has been incorporated into the roadmap",
        "Upcoming creative experimentation",
      ],
    },
  },
} satisfies ProcessSectionCopy;

const processSteps = [
  {
    title: "01 Audit",
    description: "Analyse campaigns, landing pages, forms, tracking and CRM processes, together with post-purchase activity and sales data. This enables key funnel holes to be identified.",
  },
  {
    title: "02 Strategy",
    description: "Establish ICP, offer, marketing channels, creatives’ positioning, qualifying and an optimisation roadmap.",
  },
  {
    title: "03 Launch",
    description: "Develop or enhance campaigns, landing pages, tracking, CRM, post-purchase activity and reporting.",
  },
  {
    title: "04 Compound",
    description: "Continually optimise your marketing channels, creatives, post-purchase activity and expenditure using actual customer quality and sales data.",
  },
];

export default function CompanyProcessPage() {
  return (
    <>
      <JsonLd data={webPageSchema("/company/process", "DFY Process", description)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Company", path: "/company" },
          { name: "Process", path: "/company/process" },
        ])}
      />
      <Hero
        eyebrow="Our Process"
        title="Audit, strategy, launch and compound."
        subtitle={description}
        primaryCta={{ label: "Book a Call", href: "/#free-audit-form" }}
        secondaryCta={{ label: "About DFY", href: "/company/about" }}
      />

      <ProcessSection copy={processCopy} />

      <Section tone="white" eyebrow="Process" title="What is sought to be established in each area.">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => (
            <ServiceCard key={step.title} {...step} index={index} />
          ))}
        </div>
      </Section>

      <CTASection
        eyebrow="Next…"
        title="Are you now ready to begin with a thorough audit?"
        text="We will analyse the end-to-end process, from ad click through to post-purchase activity. We will then advise on what needs to be addressed initially."
        buttonLabel="Book a Call"
        buttonHref="/#free-audit-form"
      />
    </>
  );
}
