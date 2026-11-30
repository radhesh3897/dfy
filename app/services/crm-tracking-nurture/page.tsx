import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { PlanningGuides } from "@/components/PlanningGuides";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { CaseStudyHighlight } from "@/components/CaseStudyHighlight";

export const metadata: Metadata = pageMetadata({
  title: "CRM Setup and Lead Tracking for Service Businesses",
  description:
    "Done For You sets up CRM tracking, lead attribution, and nurture sequences so your paid ads learn from real sales outcomes, not just form fills.",
  path: "/services/crm-tracking-nurture",
  keywords: [
    "CRM setup for service businesses",
    "lead tracking agency India",
    "lead nurture automation",
    "B2B CRM integration",
    "ad attribution setup",
    "CRM feedback loop Meta Ads",
    "lead quality tracking India",
  ],
});

const faqs = [
  {
    question: "Which CRM systems do you integrate with?",
    answer: "We integrate with most CRM systems currently used by Indian service sector businesses. These include HubSpot, Zoho, LeadSquared, Freshsales and bespoke Google Sheets. We implement the CRM which best suits your sales process – we do not push particular CRM solutions.",
  },
  {
    question: "How does CRM integration boost advertising?",
    answer: "By integrating CRM data with advertising accounts using CAPI or offline conversions, Meta and Google come to understand what type of leads convert into customers. They then progressively fine-tune their algorithms to target higher quality audiences.",
  },
  {
    question: "What is lead nurturing and do I require it?",
    answer: "Lead nurturing is automated communication sent to leads following form submission. For the majority of service sector businesses which have sales cycles of between 2-7 days, an automated 5-10 point email/WhatsApp nurturing programme greatly boosts enquiry response rates and enquiry-to-call-conversion.",
  },
  {
    question: "How long does CRM and tracking implementation take?",
    answer: "Generally 2-3 weeks is required to implement basic CRM, tracking and initial nurturing. More intricate attribution, particularly multi-origin, or bespoke integrations usually take 4-6 weeks. As with advertising account management, we manage CRM and tracking concurrently, meaning there is no delay to advertising launch.",
  },
  {
    question: "Can you integrate Meta Ads with my CRM?",
    answer: "Yes. We implement Meta’s Conversions API (CAPI) so that lead quality and subsequent conversion data can be relayed back to Meta. This lessens dependence on browser cookies and enhances the algorithm’s capacity to optimise for genuine customers.",
  },
];

const hobfitExample = {
  eyebrow: "Success story",
  title: null,
  summary:
    "Hobfit saw a 3.8x increase in ROAS and made a profit in excess of ₹28L by focusing Meta Advertising on its genuine paying members.",
  metrics: [
    { value: "3.8x", label: "Stable ROAS" },
    { value: "₹28L+", label: "Profit" },
    { value: "₹15L+", label: "Advertising costs" },
  ],
  linkLabel: "See Hobfit case study",
  imageAlt: "Hobfit’s Shark Tank India interviewees",
};

const guideCopy = {
  eyebrow: "Guides",
  linkLabel: "View guide",
  cards: {
    "whatsapp-business-api-tools-india": {
      title: "Top 10 WhatsApp Business API tools for lead nurturing (India)",
      description:
        "Evaluate 10 WhatsApp Business API tools suitable for Indian service sector staff. Consider factors such as inbox functionality, automation, CRM compatibility and pricing. Also contains a helpful guide to undertaking a nurturing trial.",
    },
    "whatsapp-lead-nurture-service-businesses": {
      title: "WhatsApp Lead Nurture for Service Sector Companies",
      description:
        "WhatsApp can be an effective tool for prompt lead nurturing for Indian service sector companies. Below is guidance on how to create a nurturing programme which turns advertising enquiries into call appointments.",
    },
    "good-leads-but-no-sales": {
      title: "Getting Good Leads but Not Sales? Identifying Conversion Issues",
      description:
        "Investigate why good quality leads are not converting. Examine factors such as contact, appointments, offers and reasons for loss, alongside CRM data. Subsequently, amend advertising budget accordingly.",
    },
  },
};

const problems = [
  {
    title: "Forgotten leads",
    text: "Without automated nurturing, leads with high buying interest but who do not instantly convert are eventually lost forever.",
  },
  {
    title: "No insight into which campaigns/sets/creative produced converting leads",
    text: "Budget allocation becomes speculative as you are unable to recognise which advertising was responsible for actual conversions.",
  },
  {
    title: "Incorrect ad optimisation",
    text: "Meta and Google will optimise for whatever behaviour you track. Should you track form submissions, they will specialise in attracting people to complete forms. However, without CRM integration, they will never understand your ideal customer.",
  },
  {
    title: "Manual nurturing is unsustainable",
    text: "Staff must manually contact leads by phone and WhatsApp. As the number of leads rises so does the time taken to nurture them, and so does the fall off in lead quality.",
  },
  {
    title: "No lead pipeline information",
    text: "Although leads may be collated within a spreadsheet, there is no information regarding a lead’s stage, origin or quality. Thus it is not possible to recognise which leads converted and which were lost, or why.",
  },
  {
    title: "Unclear customer acquisition costs",
    text: "As the relationship between your advertising and CRM is unlinked, you will not be able to accurately establish your true customer acquisition costs. In turn, this hampers your ability to argue for additional budget.",
  },
];

const steps = [
  {
    number: "01",
    title: "Tracking Audit",
    text: "We analyse your existing tracking, CRM, nurturing and attribution processes to highlight any issues with data flow.",
  },
  {
    number: "02",
    title: "CRM Implementation",
    text: "We implement or amend your CRM so that it incorporates lead stages, origin and quality information together with diversion protocols. This ensures all leads can be traced from initial contact.",
  },
  {
    number: "03",
    title: "Nurture Implementation",
    text: "Using your sales process as a guide, we implement automated email and WhatsApp nurturing so leads remain hot until they are prepared to convert.",
  },
  {
    number: "04",
    title: "Loop Closure",
    text: "By utilising CAPI and offline conversions we link your CRM conversion data back to Meta and Google so that advertising algorithms can learn from actual sales information.",
  },
];

const deliverables = [
  {
    title: "CRM implementation",
    text: "Lead stages, diversion protocols, origin and quality.",
  },
  {
    title: "Conversion tracking",
    text: "Meta CAPI and Google tag, alongside offline conversion event, all linked to CRM lead stages.",
  },
  {
    title: "Nurturing",
    text: "Automated 5-10 point email and/or WhatsApp nurturing, informed by your sales process, to maintain lead heat until conversion.",
  },
  {
    title: "Attribution report",
    text: "Weekly report analysing which advertising campaigns and sets produce quality leads and progress them through your pipeline.",
  },
  {
    title: "Sales data re-integration",
    text: "A procedure to relay sales staff’s lead quality observations back into advertising decision making.",
  },
  {
    title: "Lead quality rating",
    text: "An easy-to-use lead quality rating system for both your staff and CRM to assess lead quality at different pipeline points.",
  },
];

export default function CrmTrackingNurturePage() {
  return (
    <>
      <JsonLd
        data={webPageSchema(
          "/services/crm-tracking-nurture",
          "CRM Setup and Lead Tracking for Service Businesses",
          "Done For You CRM tracking, attribution, and lead nurture service for B2B and service businesses running paid ads in India.",
        )}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/b2b-lead-generation-agency" },
          { name: "CRM and Tracking", path: "/services/crm-tracking-nurture" },
        ])}
      />
      <JsonLd
        data={serviceSchema({
          name: "CRM Setup and Lead Tracking for Service Businesses",
          description:
            "CRM configuration, conversion tracking, lead nurture automation, and attribution reporting for service businesses running paid ads.",
          path: "/services/crm-tracking-nurture",
          serviceType: "CRM and lead tracking setup",
          areaServed: "India",
        })}
      />
      <JsonLd data={faqSchema(faqs)} />

      <HeroSection />

      <CaseStudyHighlight slug="hobfit" copy={hobfitExample} />

      <section className="bg-[#08111F] py-16 text-white sm:py-20 lg:py-24">
        <div className="container-wide">
          <header className="mx-auto max-w-[920px] text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#88DE7B]">Understanding the issue</p>
            <span className="mx-auto mt-5 block h-1 w-16 rounded-full bg-[#88DE7B]" />
            <h2 className="mt-7 text-[clamp(2.3rem,6.5vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.055em]">
              Damage caused by a{" "}
              <span className="text-[#88DE7B]">disconnected CRM.</span>
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/72 sm:text-xl">
              Whilst most service sector companies advertise, they often fail to integrate their CRM. Consequently, the advertising algorithm is not aware of the nature of your ideal customer.
            </p>
          </header>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {problems.map((problem) => (
              <article
                key={problem.title}
                className="rounded-[14px] border border-white/14 bg-white/[0.03] p-7 shadow-[0_22px_60px_rgba(0,0,0,0.16)]"
              >
                <span className="grid size-12 place-items-center rounded-full border border-[#88DE7B]/40 text-[#88DE7B]">
                  <CheckCircleIcon />
                </span>
                <h3 className="mt-7 text-xl font-medium tracking-[-0.03em]">{problem.title}</h3>
                <p className="mt-3 text-base leading-7 text-white/65">{problem.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 text-[#050505] sm:py-20 lg:py-24">
        <div className="container-wide">
          <header className="max-w-[820px]">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#164E50]">DFY approach</p>
            <span className="mt-5 block h-1 w-16 rounded-full bg-[#88DE7B]" />
            <h2 className="mt-7 text-[clamp(2.3rem,6.5vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.055em]">
              How we implement your CRM and tracking.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#465163] sm:text-xl">
              Below are four steps to integrate your advertising with tangible sales information and ensure decisions are always evidence-led.
            </p>
          </header>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <article
                key={step.number}
                className="rounded-[14px] border border-[#dfe6df] bg-white p-6 shadow-[0_18px_55px_rgba(22,78,80,0.06)]"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-[#164E50] text-base font-medium text-white">
                  {step.number}
                </span>
                <h3 className="mt-6 text-xl font-medium tracking-[-0.03em]">{step.title}</h3>
                <p className="mt-3 text-base leading-7 text-[#465163]">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Section tone="light" eyebrow="Elements of our implementation" title="What is encompassed by your CRM and tracking.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {deliverables.map((d) => (
            <article
              key={d.title}
              className="rounded-[14px] border border-[#dfe9dc] bg-white p-5 shadow-[0_18px_45px_rgba(5,5,5,0.05)]"
            >
              <span className="grid size-10 place-items-center rounded-full bg-[#EEF8EE] text-[#164E50]">
                <CheckIcon />
              </span>
              <h3 className="mt-5 text-xl font-medium tracking-[-0.03em]">{d.title}</h3>
              <p className="mt-3 text-base leading-7 text-[#465163]">{d.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="white" eyebrow="FAQs" title="Frequently asked questions about CRM and tracking.">
        <div className="mx-auto max-w-4xl divide-y divide-[#dfe9dc] rounded-[16px] border border-[#dfe9dc] bg-white">
          {faqs.map((faq) => (
            <article key={faq.question} className="p-6">
              <h3 className="text-lg font-medium tracking-[-0.02em] text-[#164E50]">{faq.question}</h3>
              <p className="mt-3 text-base leading-7 text-[#465163]">{faq.answer}</p>
            </article>
          ))}
        </div>
      </Section>

      <PlanningGuides
        title="Establish your ideal process first, then consider relevant software."
        slugs={Object.keys(guideCopy.cards)}
        copy={guideCopy}
      />

      <CTASection
        eyebrow="Next"
        title="Aiming to integrate your advertising with your sales?"
        text="Book a call. We will analyse your existing tracking, CRM and nurturing methods and display where lead quality may be escaping."
        buttonLabel="Book a Call"
        buttonHref="/free-audit"
      />
    </>
  );
}

function HeroSection() {
  return (
    <section className="bg-white py-12 text-[#050505] sm:py-16 lg:py-20">
      <div className="container-wide">
        <div className="max-w-[880px]">
          <h1 className="text-[clamp(2.65rem,7vw,5rem)] font-medium leading-[0.98] tracking-[-0.06em]">
            CRM, Lead Tracking and Lead Nurture
          </h1>
          <p className="mt-7 max-w-[720px] text-lg leading-8 tracking-[-0.01em] text-[#465163] sm:text-xl sm:leading-9">
            As well as advertising, you also require a system to track leads, nurture them and relay information back to your ad accounts. Otherwise the algorithm is unaware of the nature of your ideal customer.
          </p>
          <p className="mt-5 max-w-[720px] text-lg leading-8 text-[#465163] sm:text-xl sm:leading-9">
            Our solution provides a fully integrated system so that your advertising performance can be continually improved using information from leads.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/free-audit" className="min-h-[58px] rounded-md px-7 text-base sm:text-lg">
              Book a Call
              <span className="ml-3" aria-hidden="true">-&gt;</span>
            </ButtonLink>
            <ButtonLink
              href="/services/meta-ads"
              variant="secondary"
              className="min-h-[58px] rounded-md border-[#164E50] px-7 text-base text-[#164E50] sm:text-lg"
            >
              Meta Ads Service
              <span className="ml-3" aria-hidden="true">-&gt;</span>
            </ButtonLink>
          </div>
        </div>

        <div className="mt-14 grid gap-6 border-t border-[#e4e8e5] pt-10 md:grid-cols-3">
          {[
            { metric: "Quick lead nurturing", sub: "Instant automated nurturing from form submission" },
            { metric: "Accurate conversion data", sub: "CRM data relayed to Meta and Google using CAPI" },
            { metric: "Pipeline insights", sub: "Weekly report tracing a customer journey from ad clicked through to customer won" },
          ].map((item) => (
            <div key={item.metric} className="flex gap-4">
              <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full bg-[#EEF8EE] text-[#164E50]">
                <CheckIcon />
              </span>
              <div>
                <p className="text-lg font-medium tracking-[-0.02em]">{item.metric}</p>
                <p className="mt-1 text-sm leading-6 text-[#667085]">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-5" />
    </svg>
  );
}
