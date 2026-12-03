import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const description =
  "We create paid lead generation systems for EdTech businesses. These include Meta and Google Ads, plus funnel and CRM systems, along with nurturing processes which reflect your admissions process and course offering.";

export const metadata: Metadata = pageMetadata({
  title: "EdTech Lead Generation Agency India: More Enrolments",
  description,
  path: "/services/edtech-lead-generation",
  keywords: [
    "EdTech lead generation agency India",
    "lead generation for EdTech companies",
    "Meta Ads for EdTech India",
    "Google Ads for education companies",
    "student lead generation India",
    "enrolment lead generation EdTech",
    "education marketing agency India",
  ],
});

const highlights = [
  "Funnel",
  "Webinar and cohort funnels",
  "Seasonal planning",
  "Admissions funnel and CRM",
  "Google and Meta Ads",
];

const problems = [
  {
    title: "Poor cost per lead and poor admissions conversion",
    text: "Whilst many leads complete a form, very few then progress onto paid admissions. Incorrect targeting, nurturing and/or poor CRM follow-up can cause this issue.",
  },
  {
    title: "Poor webinar and demo turnout",
    text: "Although you may see high numbers of people registering for webinars or demos, only between 20-30% attend. Most leads become ‘lost’ without automated prompts and good webinar pre-nurture.",
  },
  {
    title: "Unsuitable year round spending",
    text: "Demand for EdTech services is highly seasonal, particularly around admissions periods. Spending equally throughout the year therefore sees money wasted during off-peak times and fails to sufficiently invest in periods of high consumer interest.",
  },
  {
    title: "Undifferentiated messaging",
    text: "Marketing to students, parents and professionals with the same ad and messaging does not yield great results. Each of these groups requires a unique proposition and motivator.",
  },
  {
    title: "Lack of CRM and admissions funnel insight",
    text: "Leads are often held within a CRM spreadsheet, yet it can be difficult to ascertain which are hot and which became lost several weeks previously.",
  },
  {
    title: "High competition for education related keywords",
    text: "Google Ads for educational keywords can be costly. Poorly managed match types, lack of negative keywords and/or non-ideal landing pages can all contribute to rapid budget expenditure with limited returns.",
  },
];

const approach = [
  {
    title: "Intent based audience definition",
    text: "Students, professionals and career changers are targeted through distinct advertising and landing page content.",
  },
  {
    title: "Intent-appropriate creative",
    text: "Top of funnel creative is driven by motivation and end goals. Retargeting creative then responds to concerns around cost, time and trust.",
  },
  {
    title: "Webinar and cohort funnels",
    text: "Customised registration, confirmation, prompting and post webinar nurturing – all designed to fit EdTech admissions processes.",
  },
  {
    title: "Seasonal planning",
    text: "Spending and content calendars are planned in line with EdTech admissions seasonality so that investment can be increased during periods of high consumer interest, and retained during off-peak times.",
  },
  {
    title: "CRM and admissions funnel",
    text: "Automated nurturing is provided at each admissions funnel stage meaning that no suitable lead is left without follow-up.",
  },
  {
    title: "High intent search Google Ads",
    text: "Course and career focussed search advertising, alongside well organised ad groups, negative keyword lists and landing pages which are relevant to the searched term, are used.",
  },
];

const processSteps = [
  {
    title: "Analysis",
    text: "Current campaigns, CPL, attendance and admissions conversion are analysed. Combined with analysis of your CRM, this allows us to identify areas where leads and money may be escaping.",
  },
  {
    title: "Planning",
    text: "Future 90 day audience, funnel, advertising, content and admissions period definitions are established.",
  },
  {
    title: "Implementation",
    text: "Customised advertising, landing pages, webinar and cohort funnels, CRM admissions funnel and nurturing are developed in line with your admissions process.",
  },
  {
    title: "Optimisation",
    text: "Every fortnight, lead generation targeting, content and nurturing is refined based on admissions conversion and sales comments.",
  },
];

const faqs = [
  {
    question: "What cost per lead should an EdTech company expect from Meta Ads in India?",
    answer: "Generally, cost per lead for Meta Ads in India for online courses and training falls between between ₹200 and ₹600. This is affected by course price, and the age of your target audience. Leads for higher value (>₹30,000) professional focussed programmes tend to have a higher cost per lead, but are of a higher calibre.",
  },
  {
    question: "Should EdTech companies advertise via Meta Lead Ads and/or landing pages?",
    answer: "For cheaper (<₹10,000) courses, Meta Lead Ads provide greater volume and lower cost per lead. However, for more expensive courses, a custom landing page provides improved indicators of consumer interest and increases attendee numbers. DFY advises testing both methods for new EdTech clients and then expanding the more successful option for maximising admissions to course start.",
  },
  {
    question: "How can webinars and demo call turnout be boosted?",
    answer: "Good webinar and demo attendance is achieved by employing a pre-webinar nurturing programme, 24, 1 and 15 minute pre-event prompts and a form qualifying question which excludes those with low interest. This prevents uninterested leads entering your CRM.",
  },
  {
    question: "Is it possible to advertise in peak admissions periods?",
    answer: "Yes. DFY creates advertising spending and content plans to fit EdTech admissions seasonality. These include Q1 (for January admissions), April/May (when board results and admissions occur) and Oct/Nov (for Q3 cohort starts). Spend and content are adapted to fit with differing levels of consumer interest.",
  },
  {
    question: "Do you support both online and live cohort EdTech offerings?",
    answer: "Yes. Online provision is well suited to running perpetual advertising and retargeting funnels. Live cohorts however respond well to limited time offers and webinar funnels. DFY designs a system best suited to your method of provision.",
  },
];

export default function EdtechLeadGenerationPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema(
          "/services/edtech-lead-generation",
          "EdTech Lead Generation Agency India",
          description,
        )}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/b2b-lead-generation-agency" },
          { name: "EdTech Lead Generation", path: "/services/edtech-lead-generation" },
        ])}
      />
      <JsonLd
        data={serviceSchema({
          name: "EdTech Lead Generation Agency India",
          description:
            "Meta Ads, Google Ads, and enrolment funnel systems for EdTech companies in India.",
          path: "/services/edtech-lead-generation",
          serviceType: "EdTech lead generation",
          areaServed: "India",
        })}
      />
      <JsonLd data={faqSchema(faqs)} />

      <section className="bg-[#fbfbf8] py-16 text-[#050505] sm:py-24">
        <div className="container-wide grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div>
            <h1 className="text-[clamp(2.65rem,7vw,5.25rem)] font-medium leading-[0.96] tracking-[-0.055em]">
              EdTech lead generation
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#465163] sm:text-xl sm:leading-9">
              {description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/free-audit" variant="primary">Book a Call</ButtonLink>
              <ButtonLink href="/services/meta-ads" variant="secondary">Meta Ads</ButtonLink>
            </div>
          </div>
          <aside className="rounded-[18px] border border-[#CDEECD] bg-white p-6 shadow-[0_22px_70px_rgba(22,78,80,0.08)]">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#164E50]">EdTech</p>
            <p className="mt-4 text-xl font-medium leading-tight tracking-[-0.03em] text-[#164E50]">
              Increase your numbers of admissions and reduce your cost per lead. Plus, decrease the number of leads who fail to follow-up after a webinar.
            </p>
            <ul className="mt-5 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-[#465163]">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#EEF8EE] text-[#164E50]">
                    <svg className="size-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 6l2.5 2.5 5.5-5" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <Section tone="white" eyebrow="Why EdTech lead generation doesn’t work" title="Common issues experienced by EdTech firms in their paid lead generation:">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem, index) => (
            <article key={problem.title} className="rounded-[14px] border border-[#dfe9dc] bg-white p-5 shadow-[0_18px_45px_rgba(5,5,5,0.05)]">
              <p className="text-sm font-medium text-[#164E50]">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 text-lg font-medium tracking-[-0.02em]">{problem.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#4b4b4b]">{problem.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="light" eyebrow="DFY methodology" title="How we create a lead generation system for EdTech businesses.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {approach.map((item) => (
            <article key={item.title} className="rounded-[14px] border border-[#dfe9dc] bg-white p-5 shadow-[0_18px_45px_rgba(5,5,5,0.05)]">
              <h3 className="text-lg font-medium tracking-[-0.02em] text-[#164E50]">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#4b4b4b]">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="white" eyebrow="Process" title="How we implement and optimise your EdTech lead generation.">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => (
            <article key={step.title} className="rounded-[14px] border border-[#dfe9dc] bg-white p-5 shadow-[0_18px_45px_rgba(5,5,5,0.05)]">
              <p className="text-sm font-medium text-[#164E50]">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 text-xl font-medium tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#4b4b4b]">{step.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="light" eyebrow="FAQs" title="Answers to typical queries about EdTech lead generation.">
        <div className="mx-auto max-w-4xl divide-y divide-[#dfe9dc] rounded-[16px] border border-[#dfe9dc] bg-white">
          {faqs.map((faq) => (
            <article key={faq.question} className="p-6">
              <h3 className="text-lg font-medium tracking-[-0.02em] text-[#164E50]">{faq.question}</h3>
              <p className="mt-3 text-base leading-7 text-[#465163]">{faq.answer}</p>
            </article>
          ))}
        </div>
      </Section>

      <CTASection
        eyebrow="Next Steps"
        title="Looking to boost admissions via effective paid advertising?"
        text="Book a consultation to assess your existing EdTech advertising, landing pages and nurturing. We will then clearly demonstrate where admissions are being lost."
        buttonLabel="Book a Call"
        buttonHref="/free-audit"
      />
    </>
  );
}
