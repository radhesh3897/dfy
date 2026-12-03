import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { PlanningGuides } from "@/components/PlanningGuides";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const description =
  "We provide clinics and healthcare organisations, with a patient lead generation solution involving Google and Meta advertising, geo-targeting and WhatsApp nurturing, to effectively turn leads into patients.";

export const metadata: Metadata = pageMetadata({
  title: "Clinic Lead Generation Agency in India: More Patients",
  description,
  path: "/services/clinic-lead-generation",
  keywords: [
    "clinic lead generation agency India",
    "healthcare lead generation India",
    "Meta Ads for clinics India",
    "Google Ads for doctors India",
    "patient lead generation India",
    "dental clinic lead generation",
    "dermatology clinic Meta Ads India",
  ],
});

const highlights = [
  "High-intent search advertising",
  "Geo-targeted by localised speciality",
  "WhatsApp nurturing",
  "Doctor and clinic ‘trust building’ advertising",
  "Patient nurturing CRM",
];

const problems = [
  {
    title: "Poor patient turnout",
    text: "Often patients fail to attend despite enquiring. Without WhatsApp nurturing and confirmation, 40-60% of leads become non-responsive between being contacted and attending.",
  },
  {
    title: "Wide geographical geo-targeting",
    text: "Most patients are unwilling to travel beyond 5-10km to attend a clinic. Wide geo-targets therefore result in leads being entered into a clinic’s CRM which are from too far away to attend.",
  },
  {
    title: "No high-intent search advertising",
    text: "Those who are proactively searching for a particular doctor or service represent the highest-intent leads. Unfortunately, the majority of clinics do not advertise on Google and completely overlook this lead source and so lose out on a great lead stream.",
  },
  {
    title: "No second contact following failed initial contact",
    text: "Clinics will make one attempt to contact a lead. If there is no response then they cease contact and the lead is lost. Opponents with nurturing tools are able to successfully re-contact these leads.",
  },
  {
    title: "Non ‘trust building’ advertising",
    text: "Generic stock images and advertising copy do not instil sufficient trust in potential new patients. Social evidence, doctor authority and evidenced service benefits are all important in encouraging someone to book with a clinic.",
  },
  {
    title: "No end-to-end patient pathway",
    text: "If a clinic does not have a CRM to monitor a patient’s journey from advertising engagement, to attending and then receiving treatment, it will not know which advertising is successfully driving paying patients.",
  },
];

const approach = [
  {
    title: "Geo-specific speciality targeting",
    text: "Advertising is geo-targeted to match reasonable travel distances for the relevant type of patient attendance. Specialist advertising streams are also developed for core specialities.",
  },
  {
    title: "High-intent search advertising",
    text: "Search advertising is developed for specific services and specialities such as ‘best dermatologist near me’ and ‘dental clinic in [city]’. Landing pages are then correctly linked to advertising.",
  },
  {
    title: "Trust building advertising",
    text: "Advertising includes doctors, clinic surroundings and tangible service benefits. Advertising copy is also suitable for regulatory compliance and encourages trust in a clinic prior to a patient attending for treatment.",
  },
  {
    title: "Automated patient confirmation and nurturing",
    text: "WhatsApp is used to automatically confirm and nurture patients so that they are more likely to attend. This reduces the number of non-attending patients seen by a clinic’s front desk.",
  },
  {
    title: "End-to-end patient pathway",
    text: "A pathway is developed to monitor a patient’s journey from initial enquiry, to attending and then receiving treatment. This allows a clinic to analyse cost-per-attendence and cost-per-treatment.",
  },
  {
    title: "Speciality and seasonal advertising",
    text: "Advertising is planned according to both seasonal health trends and key months for raising awareness. It is also adapted for high-intent times for particular specialities.",
  },
];

const processSteps = [
  {
    title: "Analysis",
    text: "Current advertising, geo-targeting, landing pages and nurturing processes are analysed to identify where a clinic is losing leads.",
  },
  {
    title: "Strategy",
    text: "A strategy is developed to include speciality advertising, geo-targeting, proposition and decision on whether to predominantly advertise via Google or Meta. Patient pathways are also defined.",
  },
  {
    title: "Deployment",
    text: "Advertising, landing pages, Google and Meta advertising and CRM pathways are developed and deployed to match a clinic’s patient appointment process.",
  },
  {
    title: "Refinement",
    text: "Based on patient attendance and conversion statistics, advertising, advertising copy and nurturing are refined every 2 weeks.",
  },
];

const faqs = [
  {
    question: "What Meta Ads CPL should I expect for my clinic/healthcare organisation in India?",
    answer: "India CPLs (costs per lead) for Meta Ads for clinics vary from between ₹250 and ₹800, again depending upon speciality, location and fee charged for a patient appointment. Although clinics in high value specialities such as cosmetic dermatology, fertility and ortho-opaedics will usually experience higher CPLs, they also typically achieve much greater revenue per patient. General practice and dental clinics generally experience lower CPLs but at a higher lead volume.",
  },
  {
    question: "Should I advertise on Google or Meta for my clinic?",
    answer: "Whilst for the majority of clinics, Google advertising provides greater high-intent leads as patients are searching for a resolution, Meta is a stronger platform for promoting awareness of particular services, health issues and/or seasonal themes. Typically, we will predominantly advertise on Google Search, supplemented by Meta advertising for re-engagement and local awareness raising.",
  },
  {
    question: "How is patient and health data managed in advertising?",
    answer: "We do not gather nor hold any patient health data. Leads are asked for just their name, telephone number and preferred appointment time. Furthermore, to comply with Meta’s health and wellness advertising guidelines, we do not target our Meta advertising at people with particular health issues. Google medical-related advertising utilises standard search intent targeting and does not involve personal health data.",
  },
  {
    question: "How do you boost patient clinic attendance?",
    answer: "Clinic attendance is boosted by: instant WhatsApp confirmation of a patient appointment; 24 hour and 2 hour pre-appointment WhatsApp reminders; and a form question which asks a patient about their health issue or desired service. Typically this results in a progression of patient attendance from 40 – 65 – 70 – 85%.",
  },
  {
    question: "Can advertising be developed for individual specialities?",
    answer: "Yes. We have previously developed advertising for dental, dermatology and skin care, physiotherapy, fertility, eye and multi-speciality general hospital clinics. Each speciality necessitates a differing advertising keyword, proposition and audience strategy – all of which are developed during the analysis stage.",
  },
];

const planningCopy = {
  eyebrow: "Planning resources",
  linkLabel: "Read resource →",
  cards: {
    "google-ads-vs-meta-ads-clinics-india": {
      title: "Which should I prioritise – Google or Meta advertising for my clinic in India?",
      description: "When deciding which advertising type to investigate for Indian clinics, factors to consider include search intent, search terms, online and in-person appointment facilities. Here we compare Google Search and Meta advertising.",
    },
    "clinic-landing-page-conversion": {
      title: "Clinic – Landing pages",
      description: "Ensure that your clinic’s landing page is appropriate for its service and enables patients to book appointments. Include patient validation, booking and assessment of patient attendance.",
    },
    "google-ads-search-terms-clinics": {
      title: "Google Ads search terms – analysing and excluding irrelevant clinic search terms",
      description: "Analyse search terms for a clinic, broken down by service, location and reason for appointment. This can be undertaken alongside a worksheet, negative keywords and conversion statistics.",
    },
  },
};

export default function ClinicLeadGenerationPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema(
          "/services/clinic-lead-generation",
          "Clinic Lead Generation Agency India",
          description,
        )}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/b2b-lead-generation-agency" },
          { name: "Clinic Lead Generation", path: "/services/clinic-lead-generation" },
        ])}
      />
      <JsonLd
        data={serviceSchema({
          name: "Clinic Lead Generation Agency India",
          description:
            "Meta Ads, Google Ads, and patient acquisition systems for clinics and healthcare businesses in India.",
          path: "/services/clinic-lead-generation",
          serviceType: "Clinic and healthcare lead generation",
          areaServed: "India",
        })}
      />
      <JsonLd data={faqSchema(faqs)} />

      <section className="bg-[#fbfbf8] py-16 text-[#050505] sm:py-24">
        <div className="container-wide grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div>
            <h1 className="text-[clamp(2.65rem,7vw,5.25rem)] font-medium leading-[0.96] tracking-[-0.055em]">
              Lead generation for clinics and healthcare.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#465163] sm:text-xl sm:leading-9">
              {description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/free-audit" variant="primary">Book a Call</ButtonLink>
              <ButtonLink href="/services/google-ads" variant="secondary">Google Ads</ButtonLink>
            </div>
          </div>
          <aside className="rounded-[18px] border border-[#CDEECD] bg-white p-6 shadow-[0_22px_70px_rgba(22,78,80,0.08)]">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#164E50]">Healthcare</p>
            <p className="mt-4 text-xl font-medium leading-tight tracking-[-0.03em] text-[#164E50]">
              Increase patients, increase turnout, reduce cost per patient.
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

      <Section tone="white" title="Common clinic issues when using advertising for lead generation">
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

      <Section tone="light" eyebrow="DFY method" title="Our process for developing patient lead generation for clinics.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {approach.map((item) => (
            <article key={item.title} className="rounded-[14px] border border-[#dfe9dc] bg-white p-5 shadow-[0_18px_45px_rgba(5,5,5,0.05)]">
              <h3 className="text-lg font-medium tracking-[-0.02em] text-[#164E50]">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#4b4b4b]">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="white" eyebrow="Process" title="Our process for deploying and refining a clinic’s patient lead generation.">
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

      <Section tone="light" eyebrow="FAQs" title="Frequently asked questions regarding clinic lead generation.">
        <div className="mx-auto max-w-4xl divide-y divide-[#dfe9dc] rounded-[16px] border border-[#dfe9dc] bg-white">
          {faqs.map((item) => (
            <article key={item.question} className="p-6">
              <h3 className="text-lg font-medium tracking-[-0.02em] text-[#164E50]">{item.question}</h3>
              <p className="mt-3 text-base leading-7 text-[#465163]">{item.answer}</p>
            </article>
          ))}
        </div>
      </Section>

      <PlanningGuides
        title="Map out a clinic’s patient appointment pathway."
        slugs={Object.keys(planningCopy.cards)}
        copy={planningCopy}
      />

      <CTASection
        title="Looking to attract a greater number of suitable new patients to your clinic?"
        text="Contact us to discuss your existing healthcare advertising, geo-targeting and nurturing. We will clearly demonstrate where your clinic is losing leads."
        buttonLabel="Book a Call"
        buttonHref="/free-audit"
      />
    </>
  );
}
