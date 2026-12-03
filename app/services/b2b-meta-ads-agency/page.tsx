import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { PlanningGuides } from "@/components/PlanningGuides";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const pagePath = "/services/b2b-meta-ads-agency";
const description =
  "Done For You is a Delhi NCR B2B and service business Meta Ads agency. We integrate Meta Ads with CRM and sales intelligence to ensure you are advertising to genuine customers and not just those completing forms at the lowest cost.";

export const metadata: Metadata = pageMetadata({
  title: "B2B Meta Ads Agency in India and Delhi NCR",
  description,
  path: pagePath,
  keywords: [
    "b2b meta ads agency india",
    "meta ads agency delhi ncr",
    "b2b facebook ads agency india",
    "b2b lead generation agency delhi",
    "performance marketing agency for b2b",
  ],
});

const differentiators = [
  {
    title: "Optimise for good quality pipeline",
    paragraphs: [
      "Unlike many agencies, we optimise for good quality rather than low cost leads.",
      "Good quality leads and sales dialogues are what we measure as successful, not simply lowest cost per form fill.",
    ],
  },
  {
    title: "Integration of CRM and sales intelligence with ads",
    paragraphs: ["Good quality leads and pipeline are sent back to Meta so that the algorithm can analyse and understand good customers, not just web surfers."],
  },
  {
    title: "Internal and continually tested marketing creatives",
    paragraphs: ["As marketing creatives are usually the largest influence on B2B customers, we internally design and test these – consisting of copy, propositions, statistics and video."],
  },
  {
    title: "Designed for longer sales cycles and larger sales",
    paragraphs: ["Rather than seeking to drive immediate sales (as with e-commerce), we design for lengthy sales cycles and larger sales. We again optimise for good quality pipeline, not low cost leads."],
  },
  {
    title: "Clear expenditure oversight",
    paragraphs: ["We manage Meta Ads accounts (from c.₹50,000 to c.₹5,00,000 per month) and provide clear reporting."],
  },
  {
    title: "Lead quality analysis",
    paragraphs: ["During the initial 90 days we carry out weekly analysis of campaign performance relating to lead quality and sales intelligence. After this period, we undertake monthly in-depth analysis and continue weekly pulse checks."],
  },
];

const processSteps = [
  {
    title: "Audit",
    text: "Investigate factors affecting lead quality – relating to campaigns, webpages and post-lead activity.",
  },
  {
    title: "Strategy",
    text: "Determine ideal customer profile, proposition and marketing channels. Also establish lead quality criteria and a conversion process.",
  },
  {
    title: "Execute",
    text: "Develop or refine campaigns, marketing creatives, webpages, CRM integration and post-lead activity.",
  },
  {
    title: "Refine",
    text: "Continually refine lead quality using sales intelligence and CRM results.",
  },
];

const reporting = [
  {
    title: "Revenue linked weekly analysis",
    text: "For the initial 90 days, we carry out weekly analysis of campaign performance in relation to good quality leads and sales intelligence. Thereafter, we conduct monthly in-depth analysis, supported by an ongoing weekly pulse check.",
  },
  {
    title: "Live reporting interface",
    text: "Unlike monthly PDF reports, our live reporting interface enables you to simultaneously view good quality lead information, good quality lead cost and ad expenditure – so there is no concealed data.",
  },
  {
    title: "Face-to-face contact",
    text: "You deal directly with someone who understands your account and sales intelligence. There is no need to submit requests through a helpdesk so decisions can be made quickly.",
  },
];

const industries = [
  "B2B services",
  "SaaS",
  "EdTech",
  "Clinics and health",
  "Real estate",
  "Coaching and consultancy",
  "Professionals",
  "Training institutes",
];

const faqs = [
  {
    question: "Which is the best B2B Meta Ads agency in Delhi NCR?",
    answer: "Choose the B2B Meta Ads agency that focuses on building good quality pipeline, not on low cost leads. Done For You is a Delhi NCR based agency which integrates Meta and Google Ads with CRM data and sales intelligence. As well as this, we internally design marketing creatives. You should also request that any agency demonstrates how it measures and optimises for good quality leads using CRM data.",
  },
  {
    question: "What is the cost of a B2B Meta Ads agency in India?",
    answer: "For lower value accounts, typical agency management fees range from around ₹30,000 to ₹60,000 per month. More established performance agencies charge from around ₹75,000 to ₹2,00,000 or more. Most agencies will also suggest that you should ideally spend a minimum of around ₹1,00,000 per month on ads. Again, this is in addition to the agency management fee.",
  },
  {
    question: "How does B2B Meta advertising differ from e-commerce Meta advertising?",
    answer: "Whilst e-commerce seeks to drive same day sales, B2B looks to stimulate good quality dialogue which may then result in a sale some weeks later. Consequently, B2B ads are analysed and optimised based on good quality lead and pipeline performance. Immediate return on ad spend (ROAS) is not the main concern. Often, therefore, generic e-commerce agencies do not perform so well at building good quality B2B leads.",
  },
  {
    question: "Where within Delhi NCR do you operate?",
    answer: "Our Delhi NCR base is in Kalkaji, New Delhi. We work with B2B and service sector companies throughout Delhi NCR (including Gurgaon and Noida) and also remotely with clients in India and the GCC.",
  },
];

const planningCopy = {
  eyebrow: "Planning",
  linkLabel: "Read blog →",
  cards: {
    "how-to-improve-lead-quality-meta-ads": {
      title: "Ways to enhance good quality leads from Meta Ads",
      description: "Generally, good quality leads can be enhanced. There are specific methods to further improve good quality leads for Indian B2B service sector companies.",
    },
    "b2b-saas-lead-generation-india": {
      title: "How to generate and convert good quality B2B SaaS leads",
      description: "Including how to pre-qualify and transfer trial leads to sales. Plus how to link ad spend to sales pipeline.",
    },
    "meta-ads-vs-google-ads-b2b-india": {
      title: "Meta and Google Ads – which is better for producing B2B leads in India?",
      description: "Whilst both Meta and Google Ads are used in varying ways to generate B2B leads, the most appropriate (or indeed, combination of) channels will depend on your market, product/ service and client qualification economics. There is no one-size-fits-all ‘best’ choice.",
    },
  },
};

export default function B2BMetaAdsAgencyPage() {
  return (
    <>
      <JsonLd data={webPageSchema(pagePath, "B2B Meta Ads Agency in India and Delhi NCR", description)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "B2B Lead Generation Agency", path: "/b2b-lead-generation-agency" },
          { name: "B2B Meta Ads Agency", path: pagePath },
        ])}
      />
      <JsonLd
        data={serviceSchema({
          name: "B2B Meta Ads Agency",
          description:
            "B2B Meta Ads management in India and Delhi NCR focused on qualified pipeline, CRM feedback, in-house creative, and lead quality.",
          path: pagePath,
          serviceType: "B2B Meta Ads management",
          areaServed: "India",
        })}
      />
      <JsonLd data={faqSchema(faqs)} />

      <section className="bg-[#fbfbf8] py-16 text-[#050505] sm:py-24">
        <div className="container-wide grid gap-8 lg:grid-cols-[minmax(0,1fr)_390px] lg:items-center">
          <div>
            <p className="eyebrow text-[#164E50]">B2B Meta Ads agency (Delhi NCR, India)</p>
            <h1 className="mt-5 text-[clamp(2.5rem,6.5vw,4.9rem)] font-black leading-[0.98] tracking-[-0.055em]">
              India B2B Meta Ads Agency - to build quality pipeline not low cost leads
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#465163] sm:text-xl sm:leading-9">
              {description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/free-audit" variant="primary">Book Call</ButtonLink>
              <ButtonLink href="/results" variant="secondary">View Results</ButtonLink>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="flex h-16 items-center justify-center rounded-[12px] border border-[#e4e8e5] bg-white px-4">
                <Image src="/badges/meta-business-partner.png" alt="Meta Business Partner" width={400} height={205} className="h-11 w-auto" />
              </span>
              <span className="flex h-16 items-center justify-center rounded-[12px] border border-[#e4e8e5] bg-white px-4">
                <Image src="/badges/google-partner.png" alt="Google Partner" width={600} height={287} className="h-11 w-auto" />
              </span>
            </div>
            <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-[#465163]">
              {["30+ B2B brands", "CRM pipeline", "Reporting"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span aria-hidden="true" className="text-[#164E50]">&#10003;</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <aside className="rounded-[18px] border border-[#CDEECD] bg-white p-6 shadow-[0_22px_70px_rgba(22,78,80,0.08)]">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#164E50]">The advantage</p>
            <p className="mt-4 text-2xl font-black leading-tight tracking-[-0.03em] text-[#164E50]">
              By integrating Meta with CRM and sales intelligence, we work to build good quality pipeline, not low cost leads.
            </p>
            <p className="mt-5 text-sm leading-6 text-[#667085]">
              Whilst most agencies seek to drive low cost form fills, for B2B this is often the most easily achieved and also the least profitable.
            </p>
          </aside>
        </div>
      </section>

      <Section tone="white" eyebrow="B2B advantage" title="Why B2B Meta Ads require a different approach">
        <div className="max-w-3xl space-y-5 text-lg leading-8 text-[#465163]">
          <p>
            As well as differing from e-commerce, B2B ads also differ in terms of what they aim to do. Whereas e-commerce seeks to drive immediate sales, B2B looks to stimulate good quality dialogue which may then result in a sale some weeks later.
          </p>
          <p>
            This in turn affects targeting, measurement and optimisation. Agencies which measure success in low cost leads therefore optimise for the wrong thing. We measure our success via good quality pipeline and cost per good quality sales dialogue.
          </p>
        </div>
      </Section>

      <Section tone="light" eyebrow="Why choose us" title="DFY – what sets us apart">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {differentiators.map((item) => (
            <article key={item.title} className="rounded-[14px] border border-[#dfe9dc] bg-white p-6 shadow-[0_18px_45px_rgba(5,5,5,0.05)]">
              <h3 className="text-xl font-black leading-tight tracking-[-0.02em] text-[#164E50]">{item.title}</h3>
              {item.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-sm leading-6 text-[#4b4b4b]">{paragraph}</p>
              ))}
            </article>
          ))}
        </div>
      </Section>

      <Section
        tone="white"
        eyebrow="Evidence"
        title="Evidence of good quality lead measurement"
        intro="By integrating Meta Ads with CRM and sales intelligence, we enable you to identify which leads are worth pursuing."
      >
        <article className="mx-auto max-w-3xl rounded-[16px] border border-[#dfe9dc] bg-white p-5 shadow-[0_18px_45px_rgba(5,5,5,0.05)]">
          <div className="rounded-[12px] border border-dashed border-[#CDEECD] bg-[#fbfbf8] p-5">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#164E50]">Meta Ads &amp; CRM Analysis</p>
            <div className="mt-5 grid min-h-[132px] place-items-center overflow-hidden rounded-[10px] bg-white text-center">
              <Image
                src="/proof/meta-ads-account-snapshot.png"
                alt="Example Meta Ads dashboard – lead and pipeline information"
                width={760}
                height={360}
                className="h-auto max-h-[200px] w-full object-contain"
              />
            </div>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {["47% good quality leads", "159 good quality leads", "333 total leads"].map((metric) => (
              <p key={metric} className="rounded-[10px] bg-[#EEF8EE] px-3 py-2 text-center text-sm font-semibold text-[#164E50]">
                {metric}
              </p>
            ))}
          </div>
        </article>
      </Section>

      <Section tone="light" title="For whom do we provide B2B Meta Ads?" intro="B2B and service businesses including:">
        <div className="flex flex-wrap gap-3">
          {industries.map((industry) => (
            <span key={industry} className="rounded-full border border-[#CDEECD] bg-[#EEF8EE] px-4 py-2 text-sm font-semibold text-[#164E50]">
              {industry}
            </span>
          ))}
        </div>
      </Section>

      <Section tone="white" title="Our process for managing B2B Meta Ads">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => (
            <article key={step.title} className="rounded-[14px] border border-[#dfe9dc] bg-white p-5 shadow-[0_18px_45px_rgba(5,5,5,0.05)]">
              <p className="text-sm font-black text-[#164E50]">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 text-xl font-black tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#4b4b4b]">{step.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="white" eyebrow="Reporting" title="How we report and what you can access">
        <div className="grid gap-5 md:grid-cols-3">
          {reporting.map((item) => (
            <article key={item.title} className="rounded-[14px] border border-[#dfe9dc] bg-white p-6 shadow-[0_18px_45px_rgba(5,5,5,0.05)]">
              <h3 className="text-xl font-black leading-tight tracking-[-0.02em] text-[#164E50]">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#4b4b4b]">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="light" eyebrow="FAQs" title="Frequently asked questions about B2B Meta Ads agencies">
        <div className="mx-auto max-w-4xl divide-y divide-[#dfe9dc] rounded-[16px] border border-[#dfe9dc] bg-white">
          {faqs.map((faq) => (
            <article key={faq.question} className="p-6">
              <h3 className="text-xl font-black tracking-[-0.02em] text-[#164E50]">{faq.question}</h3>
              <p className="mt-3 text-base leading-7 text-[#465163]">{faq.answer}</p>
            </article>
          ))}
        </div>
      </Section>

      <section className="bg-white py-16">
        <div className="container-wide flex flex-col items-start justify-between gap-8 rounded-sm border border-[#050505]/12 bg-[#f6f5f1] p-7 md:flex-row md:items-center">
          <div>
            <p className="eyebrow eyebrow-default">Still researching agencies?</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-black leading-none sm:text-4xl">
              See the 6 questions all B2B companies should ask when selecting a Meta Ads agency.
            </h2>
          </div>
          <ButtonLink href="/resources/blog/how-to-choose-b2b-meta-ads-agency-india" variant="dark">
            Read blog
          </ButtonLink>
        </div>
      </section>

      <PlanningGuides
        title="Enhance lead quality prior to increasing ad spend."
        slugs={Object.keys(planningCopy.cards)}
        copy={planningCopy}
      />

      <CTASection
        eyebrow="Next steps"
        title="Seeking a B2B Meta Ads agency which specialises in building good quality pipeline?"
        text="Speak to us and we will analyse your targeting, creatives, webpages, tracking and CRM intelligence. We will also illustrate where good quality pipeline is being lost."
        buttonLabel="Book Call"
        buttonHref="/free-audit"
      />
    </>
  );
}
