import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const description =
  "Done For You develops bespoke lead generation for gyms, fitness studios and personal trainers. This involves Meta and Google Ads, geo-localised advertising and WhatsApp nurture to transform leads into fee-paying members.";

export const metadata: Metadata = pageMetadata({
  title: "Gym Lead Generation Agency in India: Fill Classes",
  description,
  path: "/services/gym-lead-generation",
  keywords: [
    "gym lead generation agency India",
    "fitness studio lead generation",
    "Meta Ads for gyms India",
    "gym membership marketing agency",
    "lead generation for fitness businesses",
    "CrossFit studio lead generation India",
    "personal training leads India",
  ],
});

const highlights = [
  "Geo-localised advertising",
  "Free trial and membership advertising",
  "WhatsApp nurture",
  "Google Ads for local search",
  "Seasonality",
];

const problems = [
  {
    text: "Unsuitably large geographical areas – whilst many people complete online leads forms for gyms, they often live outside the appropriate catchment area. Typically, geo-location is either incorrectly or insufficiently defined.",
  },
  {
    title: "Unconverted free trial leads",
    text: "Although free trial advertising can be high volume, the majority of free trial leads do not then move on to become fee-paying members. Moreover, the free trial offer does not always reflect the correct consumer intent.",
  },
  {
    title: "Failure to adapt to seasonal trends",
    text: "People’s fitness needs change dramatically through the year – for instance, during New Year and the monsoon. Advertising the same campaign throughout the year results in wastage of funds during less relevant times.",
  },
  {
    title: "No WhatsApp or SMS nurture",
    text: "Generally, 3-5 points of contact are required to successfully turn leads into gym visitors. Where there is no WhatsApp auto-nurture tool, the sales team is unable to maintain even contact with leads.",
  },
  {
    title: "Non-relevant imagery",
    text: "Generic fitness images are not effective for promoting a local gym. People wish to view real images of a gym’s facilities, plus its trainers and community.",
  },
  {
    title: "No Google Ads for high intent local search",
    text: "High-intent searches include ‘gym near me’ and ‘personal trainer [city]’. Most gyms only utilise Meta Ads and so overlook this highly-convertible advertising avenue.",
  },
];

const approach = [
  {
    title: "Geo-localised advertising",
    text: "Advertising and landing pages are location specific. The geo-fencing is defined as 3-5km from the gym.",
  },
  {
    title: "Offer based advertising",
    text: "Different advertising is produced for free trial, membership and premium programmes to ensure that each consumer section sees the most relevant offer.",
  },
  {
    title: "Authentic advertising",
    text: "Advertising which displays real gym facilities, trainers and members proves more effective than generic images. Our team develops and organises photography in line with advertising themes.",
  },
  {
    title: "WhatsApp nurture",
    text: "WhatsApp is used for automated post-enquiry, pre-visit and post-visit nurturing. Qualifying questions are included within the nurture flow.",
  },
  {
    title: "Google Ads for local search",
    text: "High intent local search advertising includes terms such as ‘gym near me’, ‘personal trainer’ and ‘fitness studio’. Landing pages are again locally focussed.",
  },
  {
    title: "Seasonal",
    text: "Both spend and advertising are tailored to suit the differing demand trends for New Year, monsoon and festive seasons, so that you can exploit increased consumer intent.",
  },
];

const processSteps = [
  {
    title: "Analysis",
    text: "We analyse your existing advertising, geo-location definition, offer types, nurture procedure and value for money (CPM) to identify areas of lead generation loss.",
  },
  {
    title: "Planning",
    text: "We plan the target market, offer levels, advertising theme and geo-fencing for the next 90 days.",
  },
  {
    title: "Deployment",
    text: "We then create and deploy Meta and Google Ads, landing pages and WhatsApp nurture. All are developed to fit your membership procedure.",
  },
  {
    title: "Development",
    text: "Every two weeks we refine advertising, geo-location and offers based on statistics relating to your gym’s visit-to-membership conversion rate.",
  },
];

const faqs = [
  {
    question: "What Meta Ads CPL should gyms and fitness studios expect in India?",
    answer: "Generally, Indian gyms and fitness studios experience a Meta Ads CPL of between ₹150-500 per lead. Again, this varies depending on whether you are providing free trials, discounted or premium (greater than ₹5,000/month) membership or fitness programmes. Boutique gyms and niche fitness studios (for example CrossFit and functional fitness) usually experience a higher CPL, but with vastly improved lead standard.",
  },
  {
    question: "Should gyms employ Meta Lead Ads or divert leads to a landing page?",
    answer: "Where there is a free trial offer and basic qualifying criteria, Meta Lead Ads are an effective, high volume option. However, for premium memberships or premium fitness programmes, a specialised landing page containing gym images, evidence of trainer expertise and a defined offer is more successful at producing high standard leads. We test both methods for new gym clients.",
  },
  {
    question: "How do you avoid ‘tire kickers’ completing gym membership forms?",
    answer: "Qualifying questions are added to online forms to determine a lead’s fitness aims, present exercise regime and membership expenditure. Furthermore, advertising and landing pages are themselves pre-qualifying tools. Specificity is key – generalist advertising draws in similarly general leads. By contrast, precise definitions encourage those genuinely prepared to become members.",
  },
  {
    question: "How important is geo-targeting for gym advertising?",
    answer: "Very. Almost all members either live or work within 3-5km of a gym. We precisely geo-target ads around a gym and also tailor advertising to a locality. Wide city geo-targeting causes funds to be spent on leads from people who will never travel to your gym.",
  },
  {
    question: "Can you also advise on gym membership re-engagement and retention?",
    answer: "Yes. We can develop re-targeting advertising for current and ex-members and also design re-engagement WhatsApp nurturing for leads who enquired but did not join. Further still, we can devise referral schemes to encourage current members to refer others. These elements are all integrated within the lead generation system we devise for gyms.",
  },
];

export default function GymLeadGenerationPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema(
          "/services/gym-lead-generation",
          "Gym Lead Generation Agency India",
          description,
        )}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/b2b-lead-generation-agency" },
          { name: "Gym Lead Generation", path: "/services/gym-lead-generation" },
        ])}
      />
      <JsonLd
        data={serviceSchema({
          name: "Gym Lead Generation Agency India",
          description:
            "Meta Ads, Google Ads, and membership funnel systems for gyms and fitness studios in India.",
          path: "/services/gym-lead-generation",
          serviceType: "Gym and fitness studio lead generation",
          areaServed: "India",
        })}
      />
      <JsonLd data={faqSchema(faqs)} />

      <section className="bg-[#fbfbf8] py-16 text-[#050505] sm:py-24">
        <div className="container-wide grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div>
            <p className="eyebrow text-[#164E50]">Gym &amp; Fitness lead generation</p>
            <h1 className="mt-5 text-[clamp(2.65rem,7vw,5.25rem)] font-medium leading-[0.96] tracking-[-0.055em]">
              India gym and fitness Lead Generation Agency.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#465163] sm:text-xl sm:leading-9">
              {description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/free-audit" variant="primary">Book A Call</ButtonLink>
              <ButtonLink href="/services/meta-ads" variant="secondary">Meta Ads</ButtonLink>
            </div>
          </div>
          <aside className="rounded-[18px] border border-[#CDEECD] bg-white p-6 shadow-[0_22px_70px_rgba(22,78,80,0.08)]">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#164E50]">For fitness</p>
            <p className="mt-4 text-xl font-medium leading-tight tracking-[-0.03em] text-[#164E50]">
              Increase your membership numbers and reduce the cost per place. Plus boost the relevance of your local leads.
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

      <Section tone="white" title="Many gyms fail in lead generation via ads for these reasons:">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem, index) => (
            <article key={problem.title ?? problem.text} className="rounded-[14px] border border-[#dfe9dc] bg-white p-5 shadow-[0_18px_45px_rgba(5,5,5,0.05)]">
              <p className="text-sm font-medium text-[#164E50]">{String(index + 1).padStart(2, "0")}</p>
              {problem.title && <h3 className="mt-4 text-lg font-medium tracking-[-0.02em]">{problem.title}</h3>}
              <p className="mt-3 text-sm leading-6 text-[#4b4b4b]">{problem.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="light" eyebrow="DFY solution" title="How we develop lead generation for gyms.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {approach.map((item) => (
            <article key={item.title} className="rounded-[14px] border border-[#dfe9dc] bg-white p-5 shadow-[0_18px_45px_rgba(5,5,5,0.05)]">
              <h3 className="text-lg font-medium tracking-[-0.02em] text-[#164E50]">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#4b4b4b]">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="white" eyebrow="Process" title="Our method for deploying and developing your gym’s lead generation.">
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

      <Section tone="light" eyebrow="FAQs" title="Typical queries regarding gym lead generation.">
        <div className="mx-auto max-w-4xl divide-y divide-[#dfe9dc] rounded-[16px] border border-[#dfe9dc] bg-white">
          {faqs.map((item) => (
            <article key={item.question} className="p-6">
              <h3 className="text-lg font-medium tracking-[-0.02em] text-[#164E50]">{item.question}</h3>
              <p className="mt-3 text-base leading-7 text-[#465163]">{item.answer}</p>
            </article>
          ))}
        </div>
      </Section>

      <CTASection
        eyebrow="Next Steps"
        title="Looking to attract the ideal members to your gym?"
        text="Book a consultation to examine your current advertising, geo-targeting and nurturing procedures. We will highlight areas where your gym is currently losing leads."
        buttonLabel="Book A Call"
        buttonHref="/free-audit"
      />
    </>
  );
}
