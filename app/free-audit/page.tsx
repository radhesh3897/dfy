import type { Metadata } from "next";
import { AuditStartCard } from "@/components/AuditStartCard";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { Hero } from "@/components/Hero";
import { HeroProofCards } from "@/components/HeroProofCards";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { breadcrumbSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const description = "We will assess your advertising, web page, measurement and CRM, plus analyse the lead quality.";

export const metadata: Metadata = pageMetadata({
  title: "Book a Call",
  description,
  path: "/free-audit",
});

const reviewProof = {
  label: "Review",
  title: "Improves lead quality.",
  text: "Improves transition from ad click through to CRM and the sales nurturing and response process.",
  items: [
    {
      label: "Lead quality",
      title: "Qualified dialogue",
      text: "Ensure content is relevant, creates a sense of urgency and is sales ready.",
    },
    {
      label: "Response",
      title: "Sales input to media",
      text: "Use the sales discussion to improve both media and web pages.",
    },
    {
      label: "Analysis",
      title: "True CAC awareness",
      text: "Link source quality to CRM progress.",
    },
  ],
};

const reviewItems = [
  {
    title: "Ad content",
    description: "Whether your ad is appealing to the right audience or simply receiving low-cost clicks.",
  },
  {
    title: "Source quality",
    description: "Identifying which sources and campaigns seem to be producing good sales dialogue.",
  },
  {
    title: "Web page",
    description: "Assessing how well the web page defines an offer, buyer motivation, evidence, counter arguments and the action required.",
  },
  {
    title: "Form",
    description: "Establishing if the form gathers sufficient detail to enable lead qualification and progression.",
  },
  {
    title: "CRM",
    description: "Analyse how leads are progressed in your CRM and if quality indicators can be seen.",
  },
  {
    title: "Response methodology",
    description: "Investigating if the best time to engage via WhatsApp, email, SMS or sales response is being missed.",
  },
  {
    title: "Measurement",
    description: "Identifying where true CAC, source quality and funnel loss may not be being recognised through measurement.",
  },
];

const applyItems = [
  {
    title: "Advertising is in operation",
    description: "Ideally there will be current or recent data available for analysis relating to your campaigns.",
  },
  {
    title: "Whilst leads are being generated, they are of low quality",
    description: "Although there is lead generation, the dialogue is not in line with your business aims.",
  },
  {
    title: "Sales feel leads are unqualified",
    description: "There is an apparent difference between marketing analysis and the sales experience.",
  },
  {
    title: "You are unaware of your true CAC",
    description: "Issues with measurement and/or CRM can prevent you recognising which leads offer good value for money.",
  },
];

const bookingFormCopy = {
  step: "1 of 2",
  title: "Book a call",
  introduction: "We use Meta and Google Ads to generate our own leads. We do not buy, or have access to, lead lists or databases.",
  adsLabel: "Are you using Meta or Google Ads?",
  spendLabel: "Monthly Advertising Cost",
  spendPlaceholder: "Please choose",
  verticalLabel: "Vertical",
  verticalPlaceholder: "Please choose",
  submitLabel: "Book a call",
  reassurance: "Without obligation. We will precisely identify where issues exist within your existing campaigns.",
};

export default function GetFreeLeadQualityAuditPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema(
          "/free-audit",
          "Book a Call",
          description,
        )}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Book a Call", path: "/free-audit" },
        ])}
      />
      <JsonLd
        data={serviceSchema({
          name: "Free Strategy Call",
          description:
            "A practical review of ads, landing pages, tracking, CRM flow, follow-up, and lead quality gaps.",
          path: "/free-audit",
          serviceType: "Marketing strategy call",
        })}
      />
      <Hero
        title="Book a call to analyse your ad funnel."
        subtitle={description}
        primaryCta={{ label: "Book a call", href: "#audit-form" }}
      >
        <HeroProofCards copy={reviewProof} />
      </Hero>

      <Section
        tone="white"
        eyebrow="Areas reviewed"
        title="Below are areas affecting lead quality that we analyse."
        className="scroll-mt-24"
      >
        <div id="what-we-review" className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {reviewItems.map((item, index) => (
            <ServiceCard key={item.title} {...item} index={index} />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Who this is for"
        title="Those who recognise the impact of misalignment in enquiry quality."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {applyItems.map((item, index) => (
            <ServiceCard key={item.title} {...item} index={index} />
          ))}
        </div>
      </Section>

      <section id="audit-form" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className="container-wide grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="sticky top-28 rounded-sm border border-[#050505]/12 bg-[#f6f5f1] p-7">
            <p className="eyebrow eyebrow-default">Book a call</p>
            <h2 className="mt-4 text-4xl font-black leading-none sm:text-5xl">
              Describe what you are observing within your funnel.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#4b4b4b]">
              Although the booking form is basic, it enables us to firstly establish the current issue so that we can then advise on improvements.
            </p>
            <div className="mt-8 border-t border-[#050505]/12 pt-6">
              <h3 className="text-2xl font-black">No fluff.</h3>
              <p className="mt-3 text-base leading-7 text-[#4b4b4b]">
                We will identify what is not working and what should be changed. Should optimisation be required for lead qualification, measurement, advertising content, web page or CRM response, our call will highlight this.
              </p>
            </div>
          </div>
          <AuditStartCard sourcePath="/free-audit" copy={bookingFormCopy} />
        </div>
      </section>

      <section className="bg-[#f6f5f1] py-16">
        <div className="container-wide flex flex-col items-start justify-between gap-8 rounded-sm border border-[#050505]/12 bg-white p-7 md:flex-row md:items-center">
          <div>
            <p className="eyebrow eyebrow-default">Prior to your call</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-black leading-none">
              Following analysis of your set up, we prioritise the most influential areas for improvement.
            </h2>
          </div>
          <ButtonLink href="/b2b-lead-generation-agency" variant="dark">
            Find out more about DFY Services
          </ButtonLink>
        </div>
      </section>

      <CTASection
        eyebrow="Next"
        title="Looking to address lead quality issues?"
        text="Book a call and we will analyse your customer acquisition journey from initial ad click through to response."
        buttonLabel="Book a Call"
        buttonHref="#audit-form"
      />
    </>
  );
}
