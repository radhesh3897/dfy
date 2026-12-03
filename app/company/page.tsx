import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const description =
  "DFY provide superior service sector lead generation solutions – including advertising, landing pages, analytics, CRM, nurturing and sales reporting.";

export const metadata: Metadata = pageMetadata({
  title: "Company",
  description,
  path: "/company",
});

const companyBeliefs = [
  {
    title: "High quality is key",
    description: "Providing an easy form to fill in does not help if sales cannot then engage the client in a meaningful way.",
  },
  {
    title: "Sales reporting is key to marketing success",
    description: "Advertising platforms can analyse more effectively if a business can evidence which leads have been qualified and responded to – and which of these were good value.",
  },
  {
    title: "There is importance in the supporting structure",
    description: "Landing pages, forms, CRM, nurturing and reporting all affect how well a marketing campaign performs.",
  },
];

const processSteps = [
  {
    title: "Audit",
    description: "Analyse a business’ marketing, landing pages, forms, sales reporting and qualification and response processes to identify key sources of wastage.",
  },
  {
    title: "Strategy",
    description: "Establish ideal client profiles (ICP), proposition, marketing channels, marketing themes, qualification and analysis.",
  },
  {
    title: "Launch",
    description: "Develop or enhance a business’ marketing, landing pages, analysis, CRM, nurturing and reporting.",
  },
  {
    title: "Compound",
    description: "Continually optimise marketing channels, themes, responses and spend, using high quality leads and sales reporting evidence.",
  },
];

export default function CompanyPage() {
  return (
    <>
      <JsonLd data={webPageSchema("/company", "Company", description)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Company", path: "/company" },
        ])}
      />
      <Hero
        title="We create marketing and sales aligned solutions."
        subtitle={description}
        primaryCta={{ label: "Book a Call", href: "/#free-audit-form" }}
        secondaryCta={{ label: "Process", href: "/company/process" }}
      />

      <Section tone="white" title="Prevent wastage of money on unqualified leads.">
        <div className="rounded-[18px] border border-[#dfe6df] bg-[#fbfbf8] p-7 shadow-[0_22px_70px_rgba(15,23,42,0.06)]">
          <p className="max-w-4xl text-xl leading-9 tracking-[-0.02em] text-[#465163]">
            We equip service businesses with an approach to generate high quality leads. This includes areas such as: marketing, qualification and sales reporting.
          </p>
        </div>
      </Section>

      <Section eyebrow="What we believe" title="It is wider than just marketing.">
        <div className="grid gap-5 md:grid-cols-3">
          {companyBeliefs.map((belief, index) => (
            <ServiceCard key={belief.title} {...belief} index={index} />
          ))}
        </div>
      </Section>

      <Section tone="white" eyebrow="How we work" title="Audit, strategy, launch and compound.">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => (
            <ServiceCard key={step.title} {...step} index={index} />
          ))}
        </div>
      </Section>

      <Section eyebrow="Team" title="Once staff profiles are approved, a team area will be introduced.">
        <div className="rounded-sm border border-[#050505]/12 bg-white p-7 shadow-[0_18px_45px_rgba(5,5,5,0.06)]">
          <p className="text-lg leading-8 text-[#4b4b4b]">
            Below is an introduction to our impressive team. Further details and images will be included for members of staff once appropriate.
          </p>
        </div>
      </Section>

      <Section tone="white" eyebrow="Careers" title="Would you like to work with DFY?">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[18px] border border-[#dfe6df] bg-[#fbfbf8] p-7 shadow-[0_22px_70px_rgba(15,23,42,0.06)] md:flex-row md:items-center">
          <p className="max-w-2xl text-lg leading-8 text-[#465163]">
            Whilst we are currently not recruiting for visible positions, we are always keen to welcome great people – whether they specialise in operations, marketing, design or growth.
          </p>
          <ButtonLink href="/company/careers" className="rounded-md">
            Share Profile
          </ButtonLink>
        </div>
      </Section>

      <CTASection
        eyebrow={null}
        title="If you would like to assess where wastage may be occurring within your marketing process, we can firstly conduct a fast call."
        text="We will analyse your end-to-end marketing process and advise on what to address first."
        buttonLabel="Book a Call"
        buttonHref="/#free-audit-form"
      />
    </>
  );
}
