import { getImageProps } from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { CaseStudyHighlight } from "@/components/CaseStudyHighlight";
import "./meta-ads.css";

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
    title: "Low quality leads",
    text: "People may complete a form but are rarely sales-ready. Your Meta Ads and/or form may be reaching the incorrect people.",
  },
  {
    title: "Mistargeting",
    text: "Whilst Meta understands who completes a form, without sales data it lacks understanding about who then goes on to make purchases.",
  },
  {
    title: "Irrelevant creative",
    text: "Despite an attractive Meta Ad, it may fail to sufficiently motivate the correct customer to enquire.",
  },
  {
    title: "No CRM connection",
    text: "Should only form completion data be being recorded for your account, Meta will concentrate on maximising this. Connecting to your CRM provides Meta with data regarding which leads are of good quality.",
  },
  {
    title: "Poor landing page",
    text: "Slow loading, an imprecise proposition and/or a difficult form can all deter customers prior to them even enquiring.",
  },
  {
    title: "Unclear CAC",
    text: "Without understanding your customer acquisition cost, it can be difficult to determine how much extra to invest.",
  },
];

const methodSteps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    text: "We establish your proposition and audience and analyse the process from Meta Ad clicks to sales appointments.",
  },
  {
    number: "02",
    title: "Development & Deployment",
    text: "We develop and deploy Meta Ads and landing pages, set up lead tracking, and test different ad messages.",
  },
  {
    number: "03",
    title: "Analysis & CRM Connection",
    text: "Our system analyses Meta Ad performance and links this data to your CRM. This enables you to analyse which leads go on to be followed up and sold.",
  },
  {
    number: "04",
    title: "Optimisation & Expansion",
    text: "Under-performance is addressed and greater investment is made in Meta Ads which deliver good quality leads.",
  },
];

const methodPillars = [
  {
    title: "Strategy & Positioning",
    text: "We firstly establish your ideal customer and hone your proposition. We then decide what Meta Ad messages to trial.",
  },
  {
    title: "Excellent Creative",
    text: "We produce and design Meta Ads which relate to a customer’s problem and illustrate how you can solve it.",
  },
  {
    title: "Analysis & CRM Connection",
    text: "Our system analyses where leads come from and their progression from initial enquiry.",
  },
  {
    title: "Profitable Optimisation & Expansion",
    text: "We eliminate inefficient investment and expand high performing Meta Ads which deliver good quality leads at a viable cost.",
  },
];

const adFormats = [
  {
    title: "Image Ads",
    text: "Highly visual and therefore well suited to promotion. Good quality selling messages can also be conveyed. Trial of differing messages can efficiently occur.",
  },
  {
    title: "Video Ads",
    text: "Short videos showing a problem, solution and call to action.",
  },
  {
    title: "Lead Ads",
    text: "Advanced lead generation features including enhanced form, qualifying and re-direction facilities.",
  },
  {
    title: "Carousel Ads",
    text: "Multi-page Meta Ads which educate on a business’ offering, plus relevant issues, evidence and solutions.",
  },
  {
    title: "Collection Ads",
    text: "Structures for promoting packages, programmes and lead magnets.",
  },
  {
    title: "Retargeting Ads",
    text: "Used to re-awaken interest in a ‘warm’ audience. Concerns can also be addressed and leads can be further prompted to purchase.",
  },
];

const funnelColumns = [
  {
    number: "1",
    title: "Prospect",
    text: "Meta Ads are deployed to target a cold audience and inspire interest. Suitable leads are also generated and qualified.",
    nodes: [
      ["Cold Audience", "Identification on a large scale of best customers."],
      ["Prospecting Meta Ads", "Focused Meta Ads are used to inspire interest."],
      ["New Leads", "Generate and qualify leads for input into your lead flow."],
    ],
  },
  {
    number: "2",
    title: "Retarget & Nurture",
    text: "Suitable information is provided to those on your website with an interest in your business. This deepens trust and continues to progress customers along their buying route.",
    nodes: [
      ["Website Visitors", "Interact with interested website customers."],
      ["Retargeting Meta Ads", "Appropriate Meta Ads are directed at the right audience."],
      ["Warm Leads", "Further inspire interest and prompt intent."],
    ],
  },
  {
    number: "3",
    title: "Expand",
    text: "Investment is efficiently expanded. Decisions about which areas to expand are based on high performing aspects. Subsequently, booked revenue can then more reliably be realised.",
    nodes: [
      ["High Performing Ad Sets", "Identify high performing Meta Ads and audiences."],
      ["Investment Expansion", "Investment is efficiently expanded within high performing areas."],
      ["Booked Revenue", "Transform successful expansion into more reliable booked revenue."],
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
};

const creativeCards: CreativeCard[] = [
  {
    id: "roofing",
    title: "Stronger roof, safer home.",
    label: "Survey",
    bullets: ["Problem", "Local relevance", "Easy call to action"],
    imageAlt: "Stronger roof, safer home.",
    image: "/creative/in-house-creative-01.png",
  },
  {
    id: "comfort",
    title: "Consistent comfort",
    label: "HVAC",
    bullets: ["Fast service", "Clear pricing", "Good quality lead intent"],
    image: "/creative/in-house-creative-02.png",
  },
  {
    id: "plumbing",
    title: "Need plumbing repairs? We can deal with these promptly.",
    label: "Urgency",
    bullets: ["Urgency", "Reassurance", "Call to action"],
    imageAlt: "Need plumbing repairs? We can deal with these promptly.",
    image: "/creative/in-house-creative-03.png",
  },
  {
    id: "clinic",
    title: "Secure care, clear progression",
    label: "Clinic enquiry lead ad",
    bullets: ["Customer problem", "Lead qualifying", "Referral"],
    imageAlt: "Secure care, clear progression",
    image: "/creative/in-house-creative-04.png",
  },
  {
    id: "cleaning",
    title: "Cleaner environment, better day.",
    label: "Business reassurance",
    bullets: ["Qualified personnel", "Easy appointment booking", "Reassurance"],
    imageAlt: "Cleaner environment, better day.",
    image: "/creative/in-house-creative-05.png",
  },
  {
    id: "solar",
    title: "Cost saving and a cleaner future environment.",
    label: "Message trialling",
    bullets: ["Cost saving", "Property value", "Estimation"],
    imageAlt: "Cost saving and a cleaner future environment.",
    image: "/creative/in-house-creative-06.png",
  },
  {
    id: "build",
    title: "Well-constructed and enduring.",
    label: "Funnel",
    bullets: ["Range of services", "Intent verification", "Quote call to action"],
    image: "/creative/in-house-creative-07.png",
  },
  {
    id: "commercial",
    title: "Ensure your business investment is appropriately managed.",
    label: "B2B service",
    bullets: ["Commercial appropriateness", "Maintenance", "Fast service"],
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
  eyebrow: "Client case study",
  title: "How TalentZ raised its qualified lead rate from 23% to 63%",
  summary:
    "TalentZ wanted to reach new markets, including Canada. We adapted the ads for international prospects, refined how TalentZ qualified leads and logged each new enquiry in a shared WhatsApp tracker so the team could follow up promptly.",
  metrics: [
    { value: "23% → 63%", label: "Qualified lead rate" },
    { value: "4.8x", label: "Return on ad spend" },
    { label: "₹6.45L in revenue on ₹1.34L in ad spend" },
  ],
  linkLabel: "Read the TalentZ case study",
  imageAlt: "TalentZ introduced a real time WhatsApp logging system to log new international leads.",
};

const resultCards = [
  {
    title: "Identify unsuitable Meta leads",
    text: "Analyse which leads are being generated, how rapidly sales are following up and which Meta Ads are prompting good quality discussion.",
    tag: "Lead quality",
    href: "/resources/blog/how-to-improve-lead-quality-meta-ads",
  },
  {
    title: "Investigate where customers are being lost from your landing page",
    text: "Consider your proposition, the form and the percentage of leads which can be qualified by sales.",
    tag: "Landing pages",
    href: "/services/landing-page-cro",
  },
  {
    title: "Provide sales results analysis",
    text: "Associate lead source, qualification, appointment booking and sales data within your CRM.",
    tag: "Tracking",
    href: "/services/crm-tracking-nurture",
  },
];

const whyItems = [
  {
    title: "Specifically for service businesses",
    text: "Our Meta Ads system is built around your customer interactions, expertise and referral processes.",
  },
  {
    title: "CRM connection",
    text: "We facilitate linkage of advertising, lead source, nurturing and sales data within an optimising loop.",
  },
  {
    title: "Comprehensive ‘partner in practice’",
    text: "Our services encompass strategy, creative, Meta Ads, landing page, analysis and reporting. All of these are seamlessly combined.",
  },
];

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
      <HeroSection />
      <div className="max-sm:[content-visibility:auto] max-sm:[contain-intrinsic-block-size:auto_950px]">
        <CaseStudyHighlight slug="talentz" copy={talentzHighlight} />
      </div>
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
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-md border border-[#CDEECD] bg-[#EEF8EE] px-4 py-2 text-sm font-medium text-[#164E50]">
              <MiniIcon icon="growth" />
              Meta Ads
            </p>
            <h1 className="meta-hero-title">
              Drive high-quality leads through Meta.
            </h1>
            <p className="meta-hero-intro">
              Using your CRM and sales data, we create Meta Ads for service businesses and identify which ones are driving appropriate customers to you.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link prefetch={false} href="/#free-audit-form" className="meta-button">
                Book a Call
              </Link>
              <a href="#meta-method" className="meta-button meta-button-light">
                View Services
              </a>
            </div>
            <p className="mt-6 max-w-xl text-sm leading-6 text-[#465163]">
              Start with our <Link prefetch={false} className="font-medium text-[#164E50] underline underline-offset-4" href="/resources/meta-ads-for-service-businesses">Meta Ads guide for service businesses</Link>. If you run a gym or studio, see our <Link prefetch={false} className="font-medium text-[#164E50] underline underline-offset-4" href="/services/gym-lead-generation">gym lead generation service</Link> for trial bookings and membership enquiries.
            </p>
          </div>

          <CampaignPerformanceCard />
        </div>

        <ul className="meta-scope">
          {proofSlots.map((slot) => <li key={slot}>{slot}</li>)}
        </ul>

        <article className="meta-featured-project">
          <div className="max-w-3xl">
            <p className="inline-flex rounded-md bg-[#EEF8EE] px-4 py-2 text-sm font-medium uppercase tracking-[0.1em] text-[#164E50]">
              Featured project · TalentZ
            </p>
            <h2 className="mt-4 text-2xl font-medium tracking-[-0.035em] sm:text-3xl">
              How can service businesses improve the quality of Meta Ads leads?
            </h2>
            <p className="mt-4 max-w-[600px] text-base leading-7 text-[#465163]">
              Agree with your sales team on what makes an enquiry worth a call. Ask for that information on the form and record the sales team’s decision in the CRM. Then compare the cost per qualified lead across your campaigns.
            </p>
            <p className="mt-3 max-w-[600px] text-base leading-7 text-[#465163]">
              Use the same follow-up window for each campaign. If enquiries cost less but few qualify, check where leads stall. Form answers can reveal a mismatch with the offer, and slow follow-up can leave good enquiries unreviewed. See how we{" "}
              <Link prefetch={false} className="font-medium text-[#164E50] underline underline-offset-4" href="/services/crm-tracking-nurture">
                connect ad leads to your CRM
              </Link>.
            </p>
            <p className="mt-3 max-w-[600px] text-base leading-7 text-[#465163]">
              TalentZ’s qualified lead rate rose from 23% to 63% after we revised how the team screened and followed up with overseas enquiries.
            </p>
            <Link prefetch={false} className="mt-4 inline-block text-sm font-medium text-[#164E50] underline underline-offset-4" href="/results/talentz">
              Read the TalentZ case study
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}

function CampaignPerformanceCard() {
  return (
    <article className="meta-campaign-preview">
      <div className="flex items-center justify-between gap-4">
        <p className="text-lg font-medium">Campaigns</p>
        <span className="inline-flex items-center gap-2 text-sm font-medium text-[#164E50]">
          <span className="size-2 rounded-full bg-[#88DE7B]" />
          Preview
        </span>
      </div>
      <div className="mt-7 rounded-[12px] border border-[#e4e8e5] bg-[#fbfbf8] p-4">
        <div className="meta-campaign-chart" aria-hidden="true" />
      </div>
      <dl className="meta-metrics">
        {["Leads", "Qualified", "Cost per customer", "Appointments booked"].map((metric) => (
          <div key={metric}>
            <dt>{metric}</dt>
            <dd>Tracked</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

function ProblemSection() {
  return (
    <section className="meta-problems">
      <div className="container-wide">
        <header className="mx-auto max-w-[950px] text-center">
          <h2 className="meta-section-title">
            Common problems with Meta Ads <span className="text-[#88DE7B]">for service businesses</span>
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/72 sm:text-xl">
            These practical issues can reduce lead quality at any budget.
          </p>
        </header>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {problemCards.map((card) => (
            <article key={card.title} className="meta-problem-card">
              <h3 className="meta-problem-heading">{card.title}</h3>
              <p className="meta-problem-copy">{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MethodSection() {
  return (
    <section id="meta-method" className="meta-method">
      <div className="container-wide grid gap-8 xl:grid-cols-[310px_1fr_310px]">
        <aside className="rounded-[16px] border border-[#dfe6df] bg-white p-6 shadow-[0_18px_55px_rgba(22,78,80,0.06)]">
          <p className="text-center text-sm font-medium uppercase tracking-[0.16em] text-[#164E50]">DFY Meta Ads System</p>
          <ol className="meta-method-list">
            {methodSteps.map((step) => (
              <li key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </aside>

        <div className="xl:px-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#164E50]">A repeatable process for improving lead quality.</p>
          <h2 className="mt-8 text-[clamp(2.4rem,6vw,4.5rem)] font-medium leading-[1] tracking-[-0.06em]">
            DFY Meta Ads System
          </h2>
          <p className="mt-5 text-xl leading-8 text-[#465163]">Specialised in producing high quality leads.</p>
          <p className="mt-5 text-lg leading-8 text-[#465163]">
            Illustrative Meta Ads cost-per-lead planning ranges in India include ₹300–800 for real estate, ₹200–600 for education, ₹500–1,500 for legal and consulting, and ₹800–2,000 for B2B SaaS. Actual costs depend on the offer, targeting and landing page.
          </p>

          <div className="meta-pillars">
            {methodPillars.map((pillar) => (
              <article key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>

        <aside className="rounded-[16px] border border-[#CDEECD] bg-[#fbfdf9] p-7 text-center shadow-[0_18px_55px_rgba(22,78,80,0.06)]">
          <p className="mt-8 text-sm font-medium uppercase tracking-[0.16em] text-[#164E50]">Evidence</p>
          <div className="mt-10 space-y-9">
            <p className="text-lg font-medium text-[#164E50]">Good quality lead progression</p>
            <p className="text-lg font-medium text-[#164E50]">Clear CAC</p>
            <div className="border-t border-[#dfe6df] pt-8">
              <p className="text-lg font-medium text-[#164E50]">Cost per qualified lead</p>
              <p className="mt-3 text-base leading-7 text-[#5f6877]">Calculate cost per qualified lead by dividing campaign spend by the number of qualified leads from the same group of enquiries.</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function AdFormatsSection() {
  return (
    <section className="meta-formats">
      <div className="container-wide">
        <header className="mx-auto max-w-[920px] text-center">
          <h2 className="meta-section-title">
            Meta Ad types
          </h2>
          <p className="meta-section-intro">
            All core Meta Ad formats are included within one system so that you can simply deploy, manage and optimise Meta Ads.
          </p>
        </header>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {adFormats.map((format) => (
            <article key={format.title} className="meta-light-card">
              <h3 className="meta-card-heading">{format.title}</h3>
              <p className="meta-card-copy">{format.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FunnelSection() {
  return (
    <section className="meta-funnel">
      <div className="container-wide">
        <header className="mx-auto max-w-[950px] text-center">
          <h2 className="text-[clamp(2.35rem,6.5vw,4.55rem)] font-medium leading-[1.02] tracking-[-0.055em]">
            Prospect, retarget and expand.
          </h2>
        </header>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {funnelColumns.map((column) => (
            <article key={column.title} className="meta-funnel-card">
              <div className="flex items-center gap-5">
                <span className="meta-funnel-step">{column.number}</span>
                <h3 className="meta-funnel-heading">{column.title}</h3>
              </div>
              <p className="mt-7 text-lg leading-8 text-[#465163]">{column.text}</p>
              <ul className="meta-funnel-nodes">
                {column.nodes.map(([title, text]) => (
                  <li key={title}>
                    <h4>{title}</h4>
                    <p>{text}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CreativeShowcaseSection() {
  return (
    <section className="meta-gallery">
      <div className="container-wide text-center">
        <h2 className="mx-auto max-w-[850px] text-[clamp(2.25rem,6.5vw,4.1rem)] font-medium leading-[1.02] tracking-[-0.055em]">
          Targeted advertising
        </h2>
        <p className="mx-auto mt-5 max-w-[680px] text-lg leading-8 text-[#465163]">
          High quality Meta Ads with appropriate selling messages are utilised to encourage the right customers to book appointments.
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
    <section className="meta-sectors">
      <div className="container-wide">
        <div className="meta-sector-lines">
          {logoRows.map((row) => (
            <p key={row[0]}>{row.join(" · ")}</p>
          ))}
        </div>
        <div className="meta-call-card">
          <h2 className="text-[clamp(2rem,6vw,3rem)] font-medium leading-[1.08] tracking-[-0.05em]">
            Are you ready to efficiently utilise paid advertising for business growth?
          </h2>
          <p className="mt-5 text-lg leading-8 text-white/72">
            Book a call to clearly identify how to more profitably expand your Meta Ads.
          </p>
          <Link prefetch={false} href="/#free-audit-form" className="meta-button meta-button-light mt-8">
            Book a call
          </Link>
        </div>
      </div>
    </section>
  );
}

function ResultsProofSection() {
  return (
    <section className="meta-resources">
      <div className="container-wide">
        <header className="mx-auto max-w-[850px] text-center">
          <p className="mx-auto w-fit rounded-full border border-[#164E50] px-5 py-2 text-sm font-medium uppercase tracking-[0.12em] text-[#164E50]">
            Evidence
          </p>
          <h2 className="meta-section-title">
            Evidence is found within your lead flow.
          </h2>
          <p className="mx-auto mt-5 max-w-[760px] text-lg leading-8 text-[#465163] sm:text-xl">
            Use these resources to analyse lead quality, landing page performance and sales outcomes. See more client examples on our <Link prefetch={false} href="/results" className="underline underline-offset-4">results page</Link>.
          </p>
        </header>

        <div className="mt-12">
          <div className="grid gap-5 md:grid-cols-3">
            {resultCards.map((card) => (
              <article key={card.title} className="meta-light-card">
                <p className="meta-resource-label">{card.tag}</p>
                <h3 className="mt-5 text-xl font-medium tracking-[-0.035em]">
                  <Link prefetch={false} href={card.href} className="meta-resource-link">
                    {card.title}
                  </Link>
                </h3>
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
    <section className="meta-team">
      <div className="container-wide">
        <header className="mx-auto max-w-[920px] text-center">
          <h2 className="meta-section-title">
            Why service businesses work with DFY
          </h2>
          <p className="meta-section-intro">
            We act as your ‘partner in practice’. We help you to develop your strategy, advertising, CRM and optimisation so that you can continue to maintain exceptional customer service.
          </p>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="space-y-8">
            {whyItems.map((item) => (
              <article key={item.title} className="border-b border-[#e4e8e5] pb-8 last:border-b-0">
                <h3 className="meta-card-heading">{item.title}</h3>
                <p className="mt-3 text-lg leading-8 text-[#465163]">{item.text}</p>
              </article>
            ))}
          </div>

          <aside className="rounded-[16px] border border-[#CDEECD] bg-[#fbfdf9] p-6">
            <h3 className="text-xl font-medium text-[#164E50]">Your DFY team</h3>
            <ul className="mt-4 space-y-2 text-base text-[#465163]">
              <li>Account strategist</li>
              <li>CRM manager</li>
              <li>Ad expert</li>
              <li>Creative strategist</li>
            </ul>
            <h3 className="mt-7 text-lg font-medium text-[#164E50]">Campaign overview</h3>
            <p className="meta-card-copy">
              We track new leads, cost per lead, appointments booked and revenue.
            </p>
          </aside>
        </div>

        <div className="mt-12 flex justify-center">
          <Link prefetch={false} href="/#free-audit-form" className="meta-button">
            Book a Call
          </Link>
        </div>
      </div>
    </section>
  );
}

function CreativeTile({ card: copy }: { card: CreativeCard }) {
  const { props: { alt, ...imageProps } } = getImageProps({
    src: copy.image,
    alt: copy.imageAlt ?? "",
    width: 384,
    height: 384,
    fetchPriority: "low",
    className: "meta-creative-image",
  });

  return (
    <article className="meta-creative">
      {/* eslint-disable-next-line @next/next/no-img-element -- Next.js generates optimized srcsets on the server. */}
      <img {...imageProps} alt={alt} />
      <div className="meta-creative-copy">
        <h3>{copy.title}</h3>
        <div>
          <ul>
            {copy.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
          <p>{copy.label}</p>
        </div>
      </div>
    </article>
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
      {icon === "growth" ? (
        <><path d="M4 19h16M7 16v-5m5 5V7m5 9v-8" {...common} /><path d="m14 6 3-3 3 3" {...common} /></>
      ) : (
        <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" {...common} />
      )}
    </svg>
  );
}
