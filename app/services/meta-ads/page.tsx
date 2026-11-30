import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { CaseStudyHighlight } from "@/components/CaseStudyHighlight";

export const metadata: Metadata = pageMetadata({
  title: "Meta Ads Agency for Service Businesses",
  description:
    "Done For You builds Meta Ads systems for service businesses with lead quality tracking, creative testing, CRM feedback, and funnel improvement.",
  path: "/services/meta-ads",
  keywords: [
    "Meta Ads agency",
    "Facebook Ads for service businesses",
    "Meta lead generation agency",
    "service business paid ads",
    "lead quality tracking",
    "Done For You Meta Ads",
  ],
});

const proofSlots = [
  "Service niche",
  "Clinic funnel",
  "EdTech funnel",
  "Local service",
  "B2B service",
  "Training funnel",
];

const problemCards = [
  {
    title: "Poor quality leads",
    text: "Too broad or indifferent targeting results in people signing up to forms, but they rarely then enter proper dialogue.",
    icon: "filter",
  },
  {
    title: "Incorrect targeting",
    text: "Ads do not reach the correct audience as the advertising platform fails to learn from actual sales.",
    icon: "target",
  },
  {
    title: "Misalignment between creative and target audience",
    text: "Although visually appealing, the advertising lacks relevance to your optimum client.",
    icon: "message",
  },
  {
    title: "No CRM integration",
    text: "As there is no tracking, Meta Ads seeks to maximise form sign ups, and does not optimise for good quality sales leads.",
    icon: "database",
  },
  {
    title: "Poor landing page",
    text: "Slow loading, inadequate selling proposition, poor evidence and / or poor user experience can all silently affect your conversion rate.",
    icon: "window",
  },
  {
    title: "Unclear CAC",
    text: "Without accurate knowledge of your cost per customer, it is difficult to effectively scale your investment.",
    icon: "bars",
  },
];

const methodSteps = [
  {
    number: "01",
    title: "Discover & Strategy",
    text: "We determine your selling proposition, audience and positioning and analyse your funnel and sales qualification processes.",
    icon: "target",
  },
  {
    number: "02",
    title: "Build & Deploy",
    text: "We then design and deploy advertising, landing pages, test creative and set up the ideal lead generation process.",
    icon: "pen",
  },
  {
    number: "03",
    title: "Track & Integrate",
    text: "We integrate data on campaign effectiveness, CRM progression and sales information.",
    icon: "database",
  },
  {
    number: "04",
    title: "Optimize & Scale",
    text: "We intensify our focus on good quality information and minimise inefficiencies in order to then effectively scale investment.",
    icon: "growth",
  },
];

const methodPillars = [
  {
    title: "Strategy & Positioning",
    text: "Establish your ICP, refine your selling proposition and devise a Meta Ads strategy around good quality lead intent.",
    icon: "target",
  },
  {
    title: "Effective Creative",
    text: "Design relevant, engaging and evidential advertising to appeal to your optimum client.",
    icon: "video",
  },
  {
    title: "Tracking & CRM Integration",
    text: "Integrate information regarding where leads originate, CRM progression and sales data to ensure decisions are data informed.",
    icon: "database",
  },
  {
    title: "Optimise and Scale Profitably",
    text: "Minimise inefficiency, enhance the quality of conversions and scale investment in those areas shown to be effective.",
    icon: "growth",
  },
];

const adFormats = [
  {
    title: "Image Ads",
    text: "Static image advertising which is highly visual and allows for strong selling propositions. It also enables effective testing of messages.",
    icon: "image",
  },
  {
    title: "Video Ads",
    text: "Brief videos demonstrating a problem, solution and call to action.",
    icon: "play",
  },
  {
    title: "Lead Ads",
    text: "Enhanced lead generation advertising including improved form, filtering and onward referral functionality.",
    icon: "form",
  },
  {
    title: "Carousel Ads",
    text: "Multi-slide advertising which educates on service provision, issues, evidence and solutions.",
    icon: "grid",
  },
  {
    title: "Collection Ads",
    text: "Advertising structures to promote bundles, programmes and lead magnets.",
    icon: "bag",
  },
  {
    title: "Retargeting Ads",
    text: "Advertising for a warm audience to re-ignite intent, respond to concerns and further move leads towards purchase.",
    icon: "refresh",
  },
];

const funnelColumns = [
  {
    number: "1",
    title: "Prospect",
    text: "Cold audience targeting and advertising is used to stimulate interest and generate good quality leads.",
    color: "teal",
    nodes: [
      ["Cold Audience", "Large scale identification of optimum clients.", "users"],
      ["Prospect Advertising", "Deliver focussed advertising to stimulate interest.", "megaphone"],
      ["New Leads", "Generate and qualify leads for your lead pipeline.", "user"],
    ],
  },
  {
    number: "2",
    title: "Retarget & Nurture",
    text: "Provide suitable information to interested website visitors so as to further engender trust and advance clients’ purchasing journeys.",
    color: "green",
    nodes: [
      ["Website Visitors", "Engage with interested people visiting your website.", "screen"],
      ["Retargeting Advertising", "Deliver pertinent advertising to the correct audience.", "target"],
      ["Warm Leads", "Further stimulate interest and raise intent.", "users"],
    ],
  },
  {
    number: "3",
    title: "Scale",
    text: "Investment is scaled effectively and decisions are made on what to scale based on successful elements. Booked revenue is then more predictably generated.",
    color: "teal",
    nodes: [
      ["Successful Ad Sets", "Identify successful advertising and audience segments.", "growth"],
      ["Investment Scaling", "Effectively scale investment according to successful areas.", "database"],
      ["Booked Revenue", "Convert scalable success into more predictable revenue generation.", "money"],
    ],
  },
];

type CreativeCopy = {
  title: string;
  label: string;
  bullets: string[];
  imageAlt?: string;
};

type CreativeCard = CreativeCopy & {
  id: string;
  image: string;
  featured?: CreativeCopy;
};

const creativeCards: CreativeCard[] = [
  {
    id: "roofing",
    title: "Stronger roof. Safer home.",
    label: "Inspection service",
    bullets: ["Issue", "Evidence of local relevance", "Easy call to action"],
    imageAlt: "Stronger roof. Safer home.",
    featured: {
      title: "Stronger roof. Safer home.",
      label: "Inspection",
      bullets: ["Problem", "Local evidence", "Simple call to action"],
      imageAlt: "Stronger roof. Safer home.",
    },
    image: "/creative/in-house-creative-01.png",
  },
  {
    id: "comfort",
    title: "Comfort which you can rely on.",
    label: "HVAC",
    bullets: ["Quick service", "Transparent costing", "Good quality lead intent"],
    featured: {
      title: "Reliable comfort.",
      label: "HVAC",
      bullets: ["Quick service", "Transparent costs", "Good quality lead intent"],
      imageAlt: "Reliable comfort.",
    },
    image: "/creative/in-house-creative-02.png",
  },
  {
    id: "plumbing",
    title: "Do you need plumbing repairs? We can carry these out quickly.",
    label: "Urgency",
    bullets: ["Urgency", "Evidence of trust", "Call to action"],
    imageAlt: "Do you need plumbing repairs? We can carry these out quickly.",
    featured: {
      title: "Need plumbing repairs? We can do it quickly.",
      label: "Urgency",
      bullets: ["Urgent requirement", "Evidence of trust", "Call to action"],
      imageAlt: "Need plumbing repairs? We can do it quickly.",
    },
    image: "/creative/in-house-creative-03.png",
  },
  {
    id: "clinic",
    title: "Secure care. Clear next steps.",
    label: "Clinic lead ad",
    bullets: ["Client issue", "Lead filtering", "Referral"],
    imageAlt: "Secure care. Clear next steps.",
    image: "/creative/in-house-creative-04.png",
  },
  {
    id: "cleaning",
    title: "Cleaner surroundings. Improved day.",
    label: "Service evidence",
    bullets: ["Qualified staff", "Easy appointment arrangement", "Trust evidence"],
    imageAlt: "Cleaner surroundings. Improved day.",
    image: "/creative/in-house-creative-05.png",
  },
  {
    id: "solar",
    title: "Cost savings. A cleaner environment for the future.",
    label: "Offer testing",
    bullets: ["Cost saving", "Property value", "Estimate"],
    imageAlt: "Cost savings. A cleaner environment for the future.",
    image: "/creative/in-house-creative-06.png",
  },
  {
    id: "build",
    title: "Correctly and durably constructed.",
    label: "Funnel",
    bullets: ["Service range", "Intent verification", "Quote call to action"],
    image: "/creative/in-house-creative-07.png",
  },
  {
    id: "commercial",
    title: "Ensure your business investment is looked after.",
    label: "B2B service",
    bullets: ["Commercial suitability", "Maintenance", "Quick turnaround"],
    image: "/creative/in-house-creative-01.png",
  },
];

const logoRows = [
  ["HVAC", "Roofing", "Clinic", "Coaching", "EdTech", "Legal", "Solar", "Gym"],
  ["Plumbing", "Dental", "Finance", "Travel", "Training", "B2B service", "SaaS", "Local"],
  ["Healthcare", "Consultancy", "Real estate", "Insurance", "Education", "Repairs", "Wellness", "Events"],
  ["Accountancy", "Building", "Painting", "Automotive", "Renovation", "Agency", "Mortgage", "Storage"],
];

const talentzHighlight = {
  eyebrow: "Evidence – genuine client outcome",
  title: "TalentZ – boost in good quality leads to 63% (from 23%) and expansion to new international markets.",
  summary:
    "TalentZ aimed to expand their service to new international markets such as Canada. Previously, only 23% of leads were good quality. We developed and refined good quality lead criteria and implemented a real time system for monitoring new international sign ups. We generated a 4.8x ROI by converting an investment of ₹1.34L into revenue of ₹6.45L.",
  metrics: [
    { value: "23% → 63%", label: "Good quality leads" },
    { value: "4.8x", label: "ROI" },
    { label: "Revenue of ₹6.45L for an investment of ₹1.34L" },
  ],
  linkLabel: "Read the TalentZ case study",
  imageAlt: "TalentZ deployed a WhatsApp system to track new international sign ups in real time",
};

const resultCards = [
  {
    title: "Meta Ads lead quality project",
    text: "Following audit / project review a verified project story will be added here. No fake data is being utilised.",
    tag: "Lead quality",
  },
  {
    title: "Landing page conversion project",
    text: "Place holder for analysis of offering, landing page layout, form and referral processes to identify how to best improve conversion.",
    tag: "Conversion Rate Optimisation (CRO)",
  },
  {
    title: "CRM integration project",
    text: "Place holder for integration of advertising investment with lead quality, sales progression and client results.",
    tag: "Tracking",
  },
];

const whyItems = [
  {
    title: "Tailored to service companies",
    text: "Your Meta Ads system is developed around actual client dialogue, valuable work and effective referral procedures.",
    icon: "check",
  },
  {
    title: "CRM integration",
    text: "We assist with the integration of advertising, lead origin, nurturing and sales information in an optimising cycle.",
    icon: "check",
  },
  {
    title: "Total package ‘partner in practice’",
    text: "Our services include strategy definition, creative development, advertising, landing page production, tracking and reporting and are all integrated together.",
    icon: "check",
  },
];

const metaAdsFaqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What Meta Ads budget does a B2B service business need in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "A minimum of ₹50,000 per month ad spend is recommended for B2B service businesses running Meta Ads in India. Below this threshold the algorithm does not accumulate enough conversion data to exit the learning phase reliably. Done For You manages Meta Ads accounts from ₹50,000 to ₹5,00,000 per month.",
      },
    },
    {
      "@type": "Question",
      name: "How long before Meta Ads generate consistent leads for a service business?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "Meta Ads for service businesses typically show initial lead flow within 2 to 3 weeks. Consistent, quality lead flow stabilises between 45 and 90 days as the algorithm learns which audiences convert downstream. The first 30 days should be treated as a data-collection phase, not a performance phase.",
      },
    },
    {
      "@type": "Question",
      name: "Should B2B service businesses use Lead Ads or website conversion campaigns on Meta?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "Website conversion campaigns generally produce higher-quality leads for B2B service businesses because the visitor has to leave Meta and engage with your landing page before submitting. Lead Ads produce higher volume at lower CPL but lower intent. Done For You typically starts with website conversions for B2B and uses Lead Ads only with a strong qualification form.",
      },
    },
    {
      "@type": "Question",
      name: "What is CBO vs ABO in Meta Ads and which should service businesses use?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "CBO (Campaign Budget Optimisation) lets Meta distribute budget across ad sets automatically. ABO (Ad Set Budget Optimisation) gives manual control over each ad set's spend. Done For You uses ABO for testing new audiences and creatives, then moves proven combinations to CBO for scaling.",
      },
    },
    {
      "@type": "Question",
      name: "How does Done For You improve Meta Ads lead quality over time?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "Done For You improves Meta Ads lead quality through three systems: tighter audience targeting using high-intent signals, landing pages built to qualify visitors before form submission, and a CRM feedback loop that sends downstream conversion data back to Meta via CAPI. This combination typically reduces poor-fit leads by 40 to 60 percent within 90 days.",
      },
    },
  ],
};

export default function MetaAdsPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema(
          "/services/meta-ads",
          "Meta Ads Agency for Service Businesses",
          "Done For You Meta Ads service page for service businesses that need better lead quality and clearer sales feedback.",
        )}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "B2B Lead Generation Agency", path: "/b2b-lead-generation-agency" },
          { name: "Meta Ads", path: "/services/meta-ads" },
        ])}
      />
      <JsonLd
        data={serviceSchema({
          name: "Meta Ads for Service Businesses",
          description:
            "Meta Ads campaign strategy, creative testing, tracking, CRM feedback, and lead quality optimization for service businesses.",
          path: "/services/meta-ads",
          serviceType: "Meta Ads management",
        })}
      />
      <JsonLd data={metaAdsFaqPageSchema} />
      <HeroSection />
      <CaseStudyHighlight slug="talentz" copy={talentzHighlight} />
      <ProblemSection />
      <MethodSection />
      <AdFormatsSection />
      <FunnelSection />
      <CreativeShowcaseSection />
      <LogoCloudCtaSection />
      <ResultsProofSection />
      <WhyChooseSection />
    </>
  );
}

function HeroSection() {
  return (
    <section className="bg-white py-12 text-[#050505] sm:py-14 lg:py-16">
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-md border border-[#CDEECD] bg-[#EEF8EE] px-4 py-2 text-sm font-medium text-[#164E50]">
              <MiniIcon icon="growth" />
              Meta Ads
            </p>
            <h1 className="mt-7 max-w-[690px] text-[clamp(2.65rem,7vw,5.25rem)] font-medium leading-[0.98] tracking-[-0.06em]">
              Develop a system which generates good quality leads from your Meta Ads.
            </h1>
            <p className="mt-7 max-w-[650px] text-lg leading-8 tracking-[-0.01em] text-[#465163] sm:text-xl sm:leading-9">
              Our Meta Ads service development process uses data from a service company’s CRM and lead quality information to continually attract, qualify and convert optimal leads.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/#free-audit-form" className="min-h-[58px] rounded-md px-7 text-base sm:text-lg">
                Book a Call
                <span className="ml-3" aria-hidden="true">-&gt;</span>
              </ButtonLink>
              <ButtonLink href="#meta-method" variant="secondary" className="min-h-[58px] rounded-md border-[#164E50] px-7 text-base text-[#164E50] sm:text-lg">
                View Services
                <span className="ml-3" aria-hidden="true">-&gt;</span>
              </ButtonLink>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-[1fr_0.52fr]">
            <CampaignPerformanceCard />
            <AdPreviewCard />
          </div>
        </div>

        <div className="mt-11 grid gap-5 border-y border-[#e4e8e5] py-7 sm:grid-cols-2 lg:grid-cols-6">
          {proofSlots.map((slot) => (
            <div key={slot} className="flex items-center gap-3 text-[#818a95]">
              <IconMark />
              <span className="text-base font-medium uppercase leading-5 tracking-[0.05em]">{slot}</span>
            </div>
          ))}
        </div>

        <article className="mt-8 rounded-[18px] border border-[#CDEECD] bg-white p-5 shadow-[0_22px_70px_rgba(22,78,80,0.08)] lg:p-8">
          <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-center">
            <div>
              <h2 className="inline-flex rounded-md bg-[#EEF8EE] px-4 py-2 text-sm font-medium uppercase tracking-[0.1em] text-[#164E50]">
                Featured Project
              </h2>
              <p className="mt-5 max-w-[600px] text-lg leading-8 text-[#465163]">
                Following audit / project review a verified Meta Ads project story will be added here. This card is for a verified service breakdown. No fictitious logos, client names and / or before and after figures are being utilised.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <PlaceholderMetric label="Better quality leads" />
                <PlaceholderMetric label="Reduced cost per customer" />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {creativeCards.slice(0, 3).map((card) => (
                <CreativeTile key={card.id} card={card} compact />
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function CampaignPerformanceCard() {
  return (
    <article className="rounded-[18px] border border-[#dfe6df] bg-white p-5 shadow-[0_22px_70px_rgba(22,78,80,0.08)] sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-full bg-[#EEF8EE] text-[#164E50]">
            <MiniIcon icon="meta" />
          </span>
          <div>
            <p className="text-lg font-medium">Campaigns</p>
            <Link href="#meta-method" className="mt-1 inline-block text-sm text-[#164E50] underline">View Services</Link>
          </div>
        </div>
        <span className="inline-flex items-center gap-2 text-sm font-medium text-[#164E50]">
          <span className="size-2 rounded-full bg-[#88DE7B]" />
          Active
        </span>
      </div>
      <div className="mt-7 rounded-[12px] border border-[#e4e8e5] bg-[#fbfbf8] p-4">
        <svg viewBox="0 0 520 230" className="h-56 w-full" role="img" aria-label="Placeholder campaign performance line chart">
          <defs>
            <linearGradient id="metaChartFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#88DE7B" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#88DE7B" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          {[40, 88, 136, 184].map((y) => (
            <line key={y} x1="18" x2="500" y1={y} y2={y} stroke="#dfe6df" />
          ))}
          <path d="M24 176 L74 150 L120 160 L168 126 L214 138 L260 96 L306 122 L352 82 L398 100 L446 68 L496 42 L496 205 L24 205 Z" fill="url(#metaChartFill)" />
          <path d="M24 176 L74 150 L120 160 L168 126 L214 138 L260 96 L306 122 L352 82 L398 100 L446 68 L496 42" fill="none" stroke="#164E50" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="496" cy="42" r="6" fill="#164E50" />
        </svg>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-4">
        {["Leads", "Qualified", "Cost/customer", "Booked calls"].map((metric) => (
          <div key={metric} className="rounded-[12px] border border-[#e4e8e5] bg-white p-3">
            <p className="text-xs font-medium text-[#667085]">{metric}</p>
            <p className="mt-2 text-2xl font-medium tracking-[-0.04em] text-[#164E50]">Tracked</p>
          </div>
        ))}
      </div>
    </article>
  );
}

function AdPreviewCard() {
  return (
    <article className="rounded-[18px] border border-[#dfe6df] bg-white p-5 shadow-[0_22px_70px_rgba(22,78,80,0.08)]">
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full bg-[#164E50] text-sm font-medium text-white">DFY</span>
        <div>
          <p className="text-base font-medium">Service campaign</p>
          <p className="text-sm text-[#667085]">Preview</p>
        </div>
      </div>
      <p className="mt-5 text-lg font-medium leading-7 tracking-[-0.02em]">
        Avoid poor quality leads and develop a smart learning system.
      </p>
      <div className="mt-5 aspect-[4/3] overflow-hidden rounded-[12px] bg-[#EEF8EE]">
        <CreativePattern />
      </div>
      <div className="mt-4 rounded-md bg-[#fbfbf8] p-3">
        <p className="text-sm font-medium text-[#164E50]">Lead quality</p>
        <p className="mt-2 text-sm text-[#465163]">Develop and utilise knowledge about who constitutes good quality leads.</p>
      </div>
    </article>
  );
}

function ProblemSection() {
  return (
    <section className="bg-[#08111F] py-16 text-white sm:py-20 lg:py-24">
      <div className="container-wide">
        <header className="mx-auto max-w-[950px] text-center">
          <span className="mx-auto mt-5 block h-1 w-16 rounded-full bg-[#88DE7B]" />
          <h2 className="mt-7 text-[clamp(2.3rem,6.5vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.055em]">
            Issues with Meta Ads <span className="text-[#88DE7B]">for service companies</span>
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/72 sm:text-xl">
            Whilst often not the issue of money, most agencies miss key areas.
          </p>
        </header>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {problemCards.map((card) => (
            <article key={card.title} className="rounded-[14px] border border-white/14 bg-white/[0.03] p-7 shadow-[0_22px_60px_rgba(0,0,0,0.16)]">
              <span className="grid size-20 place-items-center rounded-full border border-white/18 text-[#CDEECD]">
                <MiniIcon icon={card.icon} />
              </span>
              <h3 className="mt-8 text-2xl font-medium tracking-[-0.04em]">{card.title}</h3>
              <p className="mt-4 text-lg leading-8 text-white/65">{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MethodSection() {
  return (
    <section id="meta-method" className="bg-white py-16 text-[#050505] sm:py-20 lg:py-24">
      <div className="container-wide grid gap-8 xl:grid-cols-[310px_1fr_310px]">
        <aside className="rounded-[16px] border border-[#dfe6df] bg-white p-6 shadow-[0_18px_55px_rgba(22,78,80,0.06)]">
          <p className="text-center text-sm font-medium uppercase tracking-[0.16em] text-[#164E50]">DFY Meta Ads System</p>
          <div className="mt-8 space-y-7">
            {methodSteps.map((step) => (
              <div key={step.number} className="grid grid-cols-[52px_1fr] gap-4">
                <span className="grid size-11 place-items-center rounded-full bg-[#164E50] text-base font-medium text-white">{step.number}</span>
                <div>
                  <span className="grid size-12 place-items-center rounded-[12px] bg-[#EEF8EE] text-[#164E50]">
                    <MiniIcon icon={step.icon} />
                  </span>
                  <h3 className="mt-3 text-lg font-medium">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#5f6877]">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>

        <div className="xl:px-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#164E50]">Proven and replicable to generate success.</p>
          <span className="mt-6 block h-1 w-16 rounded-full bg-[#164E50]" />
          <h2 className="mt-8 text-[clamp(2.4rem,6vw,4.5rem)] font-medium leading-[1] tracking-[-0.06em]">
            DFY Meta Ads System
          </h2>
          <p className="mt-5 text-xl leading-8 text-[#465163]">Designed to generate good quality leads.</p>
          <p className="mt-5 text-lg leading-8 text-[#465163]">
            Typical CPL costs for service businesses in India are: Real Estate - ₹300-800, Education – ₹200-600, Legal & Consulting – ₹500-1,500 and B2B SaaS – ₹800-2,000. These figures are for well designed campaigns with good quality lead targeting and a specific landing page.
          </p>

          <div className="mt-10 divide-y divide-dashed divide-[#dce5dc]">
            {methodPillars.map((pillar) => (
              <article key={pillar.title} className="grid gap-5 py-8 first:pt-0 sm:grid-cols-[76px_1fr]">
                <span className="grid size-16 place-items-center rounded-full border border-[#CDEECD] bg-[#EEF8EE] text-[#164E50]">
                  <MiniIcon icon={pillar.icon} />
                </span>
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.04em]">{pillar.title}</h3>
                  <p className="mt-3 max-w-[700px] text-lg leading-8 text-[#465163]">{pillar.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="rounded-[16px] border border-[#CDEECD] bg-[#fbfdf9] p-7 text-center shadow-[0_18px_55px_rgba(22,78,80,0.06)]">
          <span className="mx-auto grid size-20 place-items-center rounded-full border border-[#88DE7B] text-[#164E50]">
            <MiniIcon icon="growth" />
          </span>
          <p className="mt-8 text-sm font-medium uppercase tracking-[0.16em] text-[#164E50]">Evidence</p>
          <span className="mx-auto mt-6 block h-1 w-14 rounded-full bg-[#88DE7B]" />
          <div className="mt-10 space-y-9">
            <p className="text-lg font-medium text-[#164E50]">Good quality lead progression</p>
            <p className="text-lg font-medium text-[#164E50]">Cost per customer clarity</p>
            <div className="border-t border-[#dfe6df] pt-8">
              <p className="text-lg font-medium text-[#164E50]">Designed for evidenced success</p>
              <p className="mt-3 text-base leading-7 text-[#5f6877]">Only verified data will be added following audit / project review.</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function AdFormatsSection() {
  return (
    <section className="bg-[#fbfbf8] py-16 text-[#050505] sm:py-20 lg:py-24">
      <div className="container-wide">
        <header className="mx-auto max-w-[920px] text-center">
          <h2 className="mt-7 text-[clamp(2.25rem,6.5vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.055em]">
            Advertising types
          </h2>
          <p className="mx-auto mt-5 max-w-[720px] text-lg leading-8 text-[#465163] sm:text-xl">
            All essential Meta advertising types are integrated within one system so that you can easily deploy, manage and optimise advertising.
          </p>
        </header>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {adFormats.map((format, index) => (
            <article key={format.title} className="rounded-[16px] border border-[#dfe6df] bg-white p-5 shadow-[0_18px_55px_rgba(22,78,80,0.06)]">
              <AdMockup index={index} />
              <div className="mt-5 flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-[12px] border border-[#CDEECD] bg-[#EEF8EE] text-[#164E50]">
                  <MiniIcon icon={format.icon} />
                </span>
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.04em]">{format.title}</h3>
                  <p className="mt-2 text-base leading-7 text-[#465163]">{format.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FunnelSection() {
  return (
    <section className="bg-white py-16 text-[#050505] sm:py-20 lg:py-24">
      <div className="container-wide">
        <header className="mx-auto max-w-[950px] text-center">
          <h2 className="text-[clamp(2.35rem,6.5vw,4.55rem)] font-medium leading-[1.02] tracking-[-0.055em]">
            Prospect, retarget and scale – the full funnel.
          </h2>
          <span className="mx-auto mt-8 block h-1 w-20 rounded-full bg-[#164E50]" />
        </header>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {funnelColumns.map((column) => (
            <article key={column.title} className="rounded-[16px] border border-[#dfe6df] bg-white p-7 shadow-[0_18px_55px_rgba(22,78,80,0.06)]">
              <div className="flex items-center gap-5">
                <span className="grid size-14 place-items-center rounded-full bg-[#164E50] text-2xl font-medium text-white">{column.number}</span>
                <h3 className="text-[clamp(1.6rem,4vw,2.2rem)] font-medium tracking-[-0.045em]">{column.title}</h3>
              </div>
              <p className="mt-7 text-lg leading-8 text-[#465163]">{column.text}</p>
              <div className="mt-9 space-y-5">
                {column.nodes.map(([title, text, icon], index) => (
                  <div key={title}>
                    <FunnelNode title={title} text={text} icon={icon} tint={column.color} />
                    {index < column.nodes.length - 1 ? (
                      <div className="flex justify-center py-3 text-[#164E50]" aria-hidden="true">
                        <svg width="24" height="34" viewBox="0 0 24 34" fill="none">
                          <path d="M12 2v28m0 0 8-8m-8 8-8-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CreativeShowcaseSection() {
  return (
    <section className="overflow-x-clip bg-[#EEF8EE] py-16 text-[#050505] sm:py-20 lg:py-24">
      <div className="container-wide text-center">
        <h2 className="mx-auto max-w-[850px] text-[clamp(2.25rem,6.5vw,4.1rem)] font-medium leading-[1.02] tracking-[-0.055em]">
          Advertising which targets real clients.
        </h2>
        <p className="mx-auto mt-5 max-w-[680px] text-lg leading-8 text-[#465163]">
          Compelling advertising with clear selling propositions to encourage suitable clients to book appointments.
        </p>
      </div>
      <div className="container-wide mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {creativeCards.map((card) => (
          <CreativeTile key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}

function LogoCloudCtaSection() {
  return (
    <section className="overflow-hidden bg-[#EEF8EE] py-16 text-[#050505] sm:py-20 lg:py-24">
      <div className="relative mx-auto max-w-[1500px]">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#EEF8EE] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#EEF8EE] to-transparent" />
        <div className="space-y-6">
          {logoRows.map((row, index) => (
            <div key={`logo-row-${index}`} className="overflow-hidden">
              <div className={`logo-marquee-track ${index % 2 === 0 ? "logo-marquee-left-slow" : "logo-marquee-right-slow"}`}>
                <LogoGroup logos={row} />
                <LogoGroup logos={row} ariaHidden />
              </div>
            </div>
          ))}
        </div>
        <div className="relative z-20 mx-auto mt-10 max-w-[470px] rounded-[18px] border border-white/12 bg-[#164E50] p-8 text-center text-white shadow-[0_26px_80px_rgba(22,78,80,0.22)] sm:p-10 lg:-mt-72">
          <h2 className="text-[clamp(2rem,6vw,3rem)] font-medium leading-[1.08] tracking-[-0.05em]">
            Are you ready to effectively use paid advertising for growth?
          </h2>
          <p className="mt-5 text-lg leading-8 text-white/72">
            Book a call to establish a clear pathway to more profitably scale your Meta Ads.
          </p>
          <ButtonLink href="/#free-audit-form" variant="light" className="mt-8 min-h-[58px] rounded-md px-8 text-base sm:text-lg">
            Book a call
            <span className="ml-3" aria-hidden="true">-&gt;</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function ResultsProofSection() {
  return (
    <section className="bg-[#fbfbf8] py-16 text-[#050505] sm:py-20 lg:py-24">
      <div className="container-wide">
        <header className="mx-auto max-w-[850px] text-center">
          <p className="mx-auto w-fit rounded-full border border-[#164E50] px-5 py-2 text-sm font-medium uppercase tracking-[0.12em] text-[#164E50]">
            Evidence
          </p>
          <h2 className="mt-7 text-[clamp(2.35rem,6.5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.055em]">
            Evidence is in the lead pipeline.
          </h2>
          <p className="mx-auto mt-5 max-w-[760px] text-lg leading-8 text-[#465163] sm:text-xl">
            Below is an example of actual Meta Ads success. Further examples can be seen on our results page.
          </p>
        </header>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_360px]">
          <article className="rounded-[18px] border border-[#dfe6df] bg-white p-6 shadow-[0_22px_70px_rgba(22,78,80,0.07)] lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.14em] text-[#164E50]">Meta Ads case study</p>
                <h3 className="mt-6 text-[clamp(2rem,5vw,3.2rem)] font-medium leading-[1.08] tracking-[-0.055em]">
                  TalentZ – increased good quality leads to 63% (from 23%) and expanded to new international markets.
                </h3>
                <p className="mt-5 text-lg leading-8 text-[#465163]">
                  TalentZ wished to extend their service to new international locations such as Canada. However, only 23% of their leads were good quality. We developed and refined good quality lead criteria and implemented a real time system to monitor new international sign ups. Our investment of ₹1.34L was therefore converted into revenue of ₹6.45L, giving us a 4.8x ROI.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[
                    ["23% → 63%", "Good quality leads"],
                    ["4.8x", "ROI"],
                    [null, "Revenue of ₹6.45L for investment of ₹1.34L"],
                  ].map(([value, item]) => (
                    <div key={item} className="rounded-[12px] border border-[#CDEECD] bg-[#fbfdf9] p-4">
                      {value && <p className="text-3xl font-medium tracking-[-0.05em] text-[#164E50]">{value}</p>}
                      <p className={value ? "mt-2 text-sm leading-5 text-[#465163]" : "text-base font-medium leading-6 text-[#164E50]"}>{item}</p>
                    </div>
                  ))}
                </div>
                <ButtonLink href="/results/talentz" className="mt-8 min-h-[56px] rounded-md px-7 text-base">
                  Read the TalentZ case study
                  <span className="ml-3" aria-hidden="true">-&gt;</span>
                </ButtonLink>
              </div>
              <div className="relative min-h-[420px] overflow-hidden rounded-[14px] bg-[#EEF8EE] p-5">
                <CreativePattern />
                <div className="absolute bottom-6 left-6 right-6 rounded-[12px] border border-[#CDEECD] bg-white p-5 shadow-[0_18px_45px_rgba(22,78,80,0.14)]">
                  <p className="text-sm font-medium text-[#465163]">Lead quality score</p>
                  <p className="mt-2 text-5xl font-medium tracking-[-0.06em] text-[#164E50]">63%</p>
                  <div className="mt-4 h-3 rounded-full bg-[#EEF8EE]">
                    <div className="h-full w-2/3 rounded-full bg-[#88DE7B]" />
                  </div>
                </div>
              </div>
            </div>
          </article>

          <div className="space-y-5">
            {resultCards.map((card) => (
              <article key={card.title} className="rounded-[16px] border border-[#dfe6df] bg-white p-5 shadow-[0_18px_55px_rgba(22,78,80,0.06)]">
                <p className="text-sm font-medium uppercase tracking-[0.14em] text-[#164E50]">{card.tag}</p>
                <div className="mt-4 aspect-[16/9] overflow-hidden rounded-[12px] bg-[#EEF8EE]">
                  <CreativePattern />
                </div>
                <h3 className="mt-5 text-xl font-medium tracking-[-0.035em]">{card.title}</h3>
                <p className="mt-3 text-base leading-7 text-[#465163]">{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  return (
    <section className="bg-white py-16 text-[#050505] sm:py-20 lg:py-24">
      <div className="container-wide">
        <header className="mx-auto max-w-[920px] text-center">
          <h2 className="mt-6 text-[clamp(2.4rem,6.5vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.055em]">
            Why service companies engage DFY
          </h2>
          <p className="mx-auto mt-5 max-w-[720px] text-lg leading-8 text-[#465163] sm:text-xl">
            We become your growth ‘partner in practice’. We support you by developing your strategy, advertising, CRM and optimisation so that you are free to continue to provide excellent client service.
          </p>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="space-y-8">
            {whyItems.map((item) => (
              <article key={item.title} className="grid gap-5 border-b border-[#e4e8e5] pb-8 last:border-b-0 lg:grid-cols-[72px_1fr]">
                <span className="grid size-16 place-items-center rounded-full border border-[#dfe6df] bg-[#fbfbf8] text-[#164E50]">
                  <MiniIcon icon={item.icon} />
                </span>
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.04em]">{item.title}</h3>
                  <p className="mt-3 text-lg leading-8 text-[#465163]">{item.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="grid gap-5 xl:grid-cols-[0.75fr_1.25fr]">
            <LeadQualityFeed />
            <div className="space-y-5">
              <CampaignOverview />
              <TeamCard />
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <ButtonLink href="/#free-audit-form" className="min-h-[58px] rounded-md px-10 text-lg">
            Book a Call
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function PlaceholderMetric({ label }: { label: string }) {
  return (
    <div>
      <p className="text-[clamp(2.5rem,6vw,4rem)] font-medium leading-none tracking-[-0.06em] text-[#164E50]">Tracked</p>
      <p className="mt-2 text-base leading-6 text-[#465163]">{label}</p>
    </div>
  );
}

function AdMockup({ index }: { index: number }) {
  const dark = index === 1 || index === 5;
  return (
    <div className={`rounded-[12px] border p-3 ${dark ? "border-[#164E50] bg-[#164E50] text-white" : "border-[#dfe6df] bg-[#fbfbf8] text-[#050505]"}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`grid size-8 place-items-center rounded-full text-xs font-medium ${dark ? "bg-white text-[#164E50]" : "bg-[#EEF8EE] text-[#164E50]"}`}>DFY</span>
          <div>
            <p className="text-sm font-medium">Service advertising</p>
            <p className={`text-xs ${dark ? "text-white/60" : "text-[#667085]"}`}>Sponsored</p>
          </div>
        </div>
        <span className={dark ? "text-white/60" : "text-[#667085]"}>…</span>
      </div>
      <div className={`mt-3 grid min-h-[140px] place-items-center rounded-[10px] ${dark ? "bg-white/8" : "bg-white"}`}>
        <CreativePattern />
      </div>
    </div>
  );
}

function FunnelNode({ title, text, icon, tint }: { title: string; text: string; icon: string; tint: string }) {
  return (
    <div className={`flex gap-4 rounded-[12px] border p-5 ${tint === "green" ? "border-[#CDEECD] bg-[#f5fbf2]" : "border-[#CDEECD] bg-[#f3fbfb]"}`}>
      <span className={`grid size-14 shrink-0 place-items-center rounded-[12px] text-white ${tint === "green" ? "bg-[#5ea944]" : "bg-[#164E50]"}`}>
        <MiniIcon icon={icon} />
      </span>
      <div>
        <h4 className="text-lg font-medium tracking-[-0.03em]">{title}</h4>
        <p className="mt-1 text-base leading-6 text-[#465163]">{text}</p>
      </div>
    </div>
  );
}

function CreativeTile({ card, compact = false }: { card: CreativeCard; compact?: boolean }) {
  const copy = compact && card.featured ? card.featured : card;
  return (
    <article className={`group relative grid grid-cols-1 overflow-hidden rounded-[14px] border border-[#dfe6df] bg-white shadow-[0_18px_55px_rgba(22,78,80,0.08)] before:aspect-square before:w-full before:[grid-area:1/1] ${compact ? "min-h-[210px]" : ""}`}>
      <Image src={card.image} alt={copy.imageAlt ?? ""} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover opacity-72 transition duration-500 group-hover:scale-[1.02]" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#164E50]/92 via-[#164E50]/70 to-transparent" />
      <div className="relative flex min-w-0 flex-col justify-between gap-5 p-5 text-white [grid-area:1/1]">
        <div>
          <h3 className="max-w-[230px] text-[clamp(1.35rem,3vw,2rem)] font-medium leading-[1.08] tracking-[-0.04em] [overflow-wrap:anywhere]">{copy.title}</h3>
          <span className="mt-5 block h-1 w-10 rounded-full bg-[#88DE7B]" />
        </div>
        <div>
          <ul className="space-y-2">
            {copy.bullets.map((bullet) => (
              <li key={bullet} className="flex items-center gap-2 text-sm font-medium">
                <span className="size-1.5 rounded-full bg-[#88DE7B]" />
                {bullet}
              </li>
            ))}
          </ul>
          <p className="mt-4 inline-flex rounded-md bg-[#88DE7B] px-3 py-2 text-xs font-medium uppercase tracking-[0.08em] text-[#164E50]">{copy.label}</p>
        </div>
      </div>
    </article>
  );
}

function LogoGroup({ logos, ariaHidden = false }: { logos: string[]; ariaHidden?: boolean }) {
  return (
    <div className="flex min-w-max shrink-0 items-center gap-12 px-6">
      {logos.map((logo, index) => (
        <div key={`${logo}-${index}`} aria-hidden={ariaHidden} className="flex min-w-[160px] items-center gap-3 text-[#7a838f] opacity-65">
          <IconMark />
          <span className="text-base font-medium uppercase tracking-[0.08em]">{logo}</span>
        </div>
      ))}
    </div>
  );
}

function LeadQualityFeed() {
  const leads = ["Roofing service", "HVAC fitting", "Clinic inquiry", "Training programme"];
  return (
    <article className="rounded-[16px] border border-[#dfe6df] bg-white p-5 shadow-[0_18px_55px_rgba(22,78,80,0.06)]">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">Lead Quality Feed</h3>
        <span className="inline-flex items-center gap-2 text-sm text-[#164E50]"><span className="size-2 rounded-full bg-[#88DE7B]" /> Live</span>
      </div>
      <div className="mt-5 space-y-3">
        {leads.map((lead, index) => (
          <div key={lead} className="flex items-center gap-3 rounded-[12px] border border-[#e4e8e5] p-3">
            <span className="grid size-11 place-items-center rounded-[10px] bg-[#EEF8EE] text-[#164E50]">
              <MiniIcon icon={index === 0 ? "home" : index === 1 ? "water" : index === 2 ? "plus" : "education"} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">Good quality lead</p>
              <p className="truncate text-xs text-[#667085]">{lead}</p>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

function CampaignOverview() {
  return (
    <article className="rounded-[16px] border border-[#dfe6df] bg-white p-5 shadow-[0_18px_55px_rgba(22,78,80,0.06)]">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-medium">Campaign summary</h3>
        <span className="rounded-md border border-[#dfe6df] px-3 py-2 text-xs text-[#465163]">In last 30 days</span>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-4">
        {["New leads", "Cost per lead", "Jobs booked", "Revenue"].map((item) => (
          <div key={item} className="rounded-[10px] border border-[#e4e8e5] p-3">
            <p className="text-xs text-[#667085]">{item}</p>
            <p className="mt-2 text-xl font-medium text-[#164E50]">Tracked</p>
          </div>
        ))}
      </div>
      <div className="mt-5 h-44 rounded-[12px] bg-[#fbfbf8] p-4">
        <svg viewBox="0 0 520 160" className="h-full w-full" aria-hidden="true">
          {[30, 70, 110].map((y) => <line key={y} x1="10" x2="510" y1={y} y2={y} stroke="#dfe6df" />)}
          <path d="M14 130 C70 88 110 110 158 75 C210 35 246 88 300 54 C352 18 396 62 452 30 C482 14 498 18 510 10" fill="none" stroke="#164E50" strokeWidth="4" strokeLinecap="round" />
          <path d="M14 146 C84 124 132 130 190 104 C244 78 292 98 346 70 C410 42 468 64 510 40" fill="none" stroke="#88DE7B" strokeWidth="4" strokeDasharray="8 10" strokeLinecap="round" />
        </svg>
      </div>
    </article>
  );
}

function TeamCard() {
  const team = ["Account strategist", "CRM manager", "Ad specialist", "Creative strategist"];
  return (
    <article className="rounded-[16px] border border-[#dfe6df] bg-white p-5 shadow-[0_18px_55px_rgba(22,78,80,0.06)]">
      <h3 className="text-lg font-medium">Your DFY team</h3>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {team.map((role, index) => (
          <div key={role} className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-[#EEF8EE] text-sm font-medium text-[#164E50]">{index + 1}</span>
            <div>
              <p className="text-sm font-medium">{role}</p>
              <p className="text-xs text-[#667085]">Place holder</p>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

function CreativePattern() {
  return (
    <div className="relative h-full min-h-[120px] w-full overflow-hidden bg-[radial-gradient(circle_at_70%_25%,rgba(136,222,123,0.36),transparent_24%),linear-gradient(135deg,#EEF8EE,#ffffff)]">
      <div className="absolute left-6 top-6 h-16 w-28 rounded-[10px] bg-white/80 shadow-[0_12px_30px_rgba(22,78,80,0.1)]" />
      <div className="absolute bottom-7 right-7 h-28 w-28 rounded-full border border-[#CDEECD] bg-[#164E50]/10" />
      <div className="absolute bottom-6 left-6 h-3 w-32 rounded-full bg-[#164E50]/28" />
      <div className="absolute bottom-12 left-6 h-3 w-20 rounded-full bg-[#88DE7B]/65" />
    </div>
  );
}

function IconMark() {
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#EEF8EE] text-[#164E50]" aria-hidden="true">
      <MiniIcon icon="spark" />
    </span>
  );
}

function MiniIcon({ icon }: { icon: string }) {
  const common = {
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none">
      {icon === "meta" ? (
        <path d="M4 14c1.4-5 3.3-7 5.5-7 2 0 3.1 1.6 4.5 4 1.4-2.4 2.6-4 4.4-4 2.1 0 3.6 2.2 3.6 5.2 0 3.3-1.4 4.8-3.2 4.8-1.6 0-2.9-1.1-4.8-4.6-1.8 3.5-3.2 4.6-4.9 4.6C6.9 17 5.5 15.8 4 14Z" {...common} />
      ) : icon === "target" ? (
        <><circle cx="12" cy="12" r="8" {...common} /><circle cx="12" cy="12" r="3" {...common} /><path d="M15 9l4-4m0 0h-3m3 0v3" {...common} /></>
      ) : icon === "filter" ? (
        <path d="M4 5h16l-6 7v5l-4 2v-7L4 5Z" {...common} />
      ) : icon === "message" ? (
        <><path d="M4 5h11a4 4 0 0 1 4 4v3a4 4 0 0 1-4 4H9l-5 3V5Z" {...common} /><path d="m10 9 4 4m0-4-4 4" {...common} /></>
      ) : icon === "database" ? (
        <><ellipse cx="12" cy="6" rx="7" ry="3" {...common} /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" {...common} /></>
      ) : icon === "window" || icon === "screen" ? (
        <><rect x="4" y="5" width="16" height="12" rx="2" {...common} /><path d="M8 21h8m-4-4v4" {...common} /></>
      ) : icon === "bars" || icon === "growth" ? (
        <><path d="M4 19h16M7 16v-5m5 5V7m5 9v-8" {...common} /><path d="m14 6 3-3 3 3" {...common} /></>
      ) : icon === "pen" ? (
        <path d="M4 20h4L19 9l-4-4L4 16v4Zm11-15 4 4" {...common} />
      ) : icon === "video" || icon === "play" ? (
        <><rect x="4" y="5" width="16" height="14" rx="2" {...common} /><path d="m10 9 5 3-5 3V9Z" {...common} /></>
      ) : icon === "image" ? (
        <><rect x="4" y="5" width="16" height="14" rx="2" {...common} /><path d="m7 16 4-4 3 3 2-2 3 3" {...common} /></>
      ) : icon === "form" ? (
        <><rect x="6" y="3" width="12" height="18" rx="2" {...common} /><path d="M9 8h6M9 12h6M9 16h3" {...common} /></>
      ) : icon === "grid" ? (
        <><rect x="4" y="4" width="6" height="6" rx="1" {...common} /><rect x="14" y="4" width="6" height="6" rx="1" {...common} /><rect x="4" y="14" width="6" height="6" rx="1" {...common} /><rect x="14" y="14" width="6" height="6" rx="1" {...common} /></>
      ) : icon === "bag" ? (
        <><path d="M6 8h12l-1 12H7L6 8Z" {...common} /><path d="M9 8a3 3 0 0 1 6 0" {...common} /></>
      ) : icon === "refresh" ? (
        <><path d="M20 7v5h-5M4 17v-5h5" {...common} /><path d="M18 12a6 6 0 0 0-10-4L4 12m16 0-4 4a6 6 0 0 1-10-4" {...common} /></>
      ) : icon === "users" ? (
        <><circle cx="9" cy="9" r="3" {...common} /><circle cx="16" cy="10" r="2.5" {...common} /><path d="M3 20c.8-4 3-6 6-6s5.2 2 6 6m2-5c2 .7 3.3 2.3 4 5" {...common} /></>
      ) : icon === "megaphone" ? (
        <><path d="M4 13h3l10 4V7L7 11H4v2Z" {...common} /><path d="M7 13v5" {...common} /></>
      ) : icon === "user" ? (
        <><circle cx="12" cy="8" r="4" {...common} /><path d="M5 21a7 7 0 0 1 14 0" {...common} /></>
      ) : icon === "money" ? (
        <><circle cx="12" cy="12" r="8" {...common} /><path d="M12 8v8m-2-2.5c.5.8 1.4 1.2 2.5 1.1 1.2 0 2-.6 2-1.6s-.8-1.4-2.4-1.8C10.7 10.9 10 10.3 10 9.4s.8-1.6 2-1.7c1-.1 1.8.2 2.4.9" {...common} /></>
      ) : icon === "home" ? (
        <path d="M4 11 12 4l8 7v9H6v-9Zm6 9v-6h4v6" {...common} />
      ) : icon === "water" ? (
        <path d="M12 3s6 6.2 6 11a6 6 0 0 1-12 0c0-4.8 6-11 6-11Z" {...common} />
      ) : icon === "plus" ? (
        <path d="M12 5v14M5 12h14" {...common} />
      ) : icon === "education" ? (
        <><path d="M4 9 12 5l8 4-8 4-8-4Z" {...common} /><path d="M7 11v5c2.2 1.7 7.8 1.7 10 0v-5" {...common} /></>
      ) : icon === "check" ? (
        <path d="M20 6 9 17l-5-5" {...common} />
      ) : (
        <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" {...common} />
      )}
    </svg>
  );
}
