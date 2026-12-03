import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { PlanningGuides } from "@/components/PlanningGuides";
import { resourceCards } from "@/data/marketingPages";
import { blogPosts, formatPostDate, type BlogPost } from "@/data/blogPosts";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const description =
  "Access DFY blog posts and resources to assist with lead quality, measurement and CRM and sales nurturing.";

export const metadata: Metadata = pageMetadata({
  title: "Resources for Better Lead Quality",
  description,
  path: "/resources",
});

const latestArticleCopy: Record<string, Pick<BlogPost, "category" | "title" | "description">> = {
  "/resources/blog/google-ads-search-terms-clinics": {
    category: "Google Ads",
    title: "Google Ads – researching and excluding irrelevant clinic search terms",
    description: "Research relevant and irrelevant search terms for each clinic, service and reason for booking. Research using a worksheet and in conjunction with negative keywords and conversion data.",
  },
  "/resources/blog/broad-phrase-exact-match-google-ads": {
    category: "Google Ads",
    title: "Using Google Ads broad, phrase and exact match for lead generation.",
    description: "Explain the uses of broad, phrase and exact match. Reflect on how search intent, Smart Bidding and negative keywords all affect lead generation. And also, how to effectively measure lead quality within your experimentation.",
  },
  "/resources/blog/whatsapp-business-api-tools-india": {
    category: "Lead nurturing",
    title: "Top 10 WhatsApp Business API lead nurturing tools (India)",
    description: "Choose from WhatsApp Business API services which provide team inboxes, no code, multi-channel and/or developer led tools. Assess options based on subscription fees, personnel, automation and messaging costs. Test tools and ensure that they can record permissions, update a CRM and process opt-outs. Also, confirm that tools can transfer leads to a member of staff. Nevertheless, no provider can assure that sales and/or compliance will necessarily improve.",
  },
};

const latestArticles = [...blogPosts]
  .sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date))
  .slice(0, 3)
  .map((post) => {
    const copy = post.updated === "2026-12-03" ? latestArticleCopy[post.href] : undefined;
    const date = post.updated ?? post.date;

    return {
      ...post,
      ...copy,
      displayDate: copy ? "Updated: 3 rd December 2026" : `${post.updated ? "Updated " : ""}${formatPostDate(date)}`,
    };
  });

type ResourceGuide = { href: string; title: string; description: string; type?: string };

const resourceCopy: Record<string, Omit<ResourceGuide, "href">> = {
  "/resources/lead-quality-checklist": {
    title: "Lead quality checklist",
    description: "A straightforward tool to assess the quality of your paid advertising leads and ascertain where lead quality might be lost.",
  },
  "/resources/meta-ads-for-service-businesses": {
    type: "Guide",
    title: "Meta Ads",
    description: "How service businesses can make use of Meta Ads, in addition to not solely focussing on low fill-in cost leads.",
  },
  "/resources/google-ads-for-service-businesses": {
    type: "Guide",
    title: "Google Ads",
    description: "How to address high search intent and maintain lead quality. Plus how to measure sales performance.",
  },
};

const guides = resourceCards.flatMap(({ href }) => {
  const copy = resourceCopy[href];
  return copy ? [{ href, ...copy }] : [];
});

const planningCopy = {
  eyebrow: "Planning resources",
  linkLabel: "Read resource →",
  cards: {
    "b2b-saas-lead-generation-india": {
      title: "Producing high quality B2B SaaS leads and converting to closed demos",
      description: "How to further qualify test leads and submit them to sales. And how to link advertising spend to your sales pipeline.",
    },
    "meta-ads-vs-google-ads-b2b-india": {
      title: "Contrasting Meta and Google Ads for developing B2B leads (India)",
      description: "Whilst both Meta and Google Ads are applied in differing ways to generate B2B leads, the most appropriate (or optimum combination of) advertising channel(s) for your business will depend on factors such as market demand, product/ service relevance and client qualification economic model. There is no single universally optimal choice.",
    },
    "how-to-improve-lead-quality-meta-ads": {
      title: "Enhancing lead quality from Meta Ads",
      description: "Typically, lead quality can be enhanced. For Indian B2B service businesses there are particular methods for doing so.",
    },
    "landing-page-conversion-rate-service-businesses": {
      title: "Indian service business landing page conversion rates",
      description: "Ascertain and then enhance your ideal landing page conversion rate – for Indian service companies that use digital paid advertising.",
    },
    "whatsapp-lead-nurture-service-businesses": {
      title: "WhatsApp lead nurturing (India)",
      description: "Indian service businesses can successfully apply WhatsApp for lead nurturing. Learn how to develop a WhatsApp lead nurturing strategy and convert advertising leads into bookings.",
    },
    "b2b-meta-ads-agency-cost-india": {
      title: "Meta ad agency cost",
      description: "Describe the parts of an agency quotation. Subsequently, illustrate a rupee-based budget. Evaluate various pricing approaches and include an exemplar. Note too a core list of items to include within a quotation.",
    },
  },
};

export default function ResourcesPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema(
          "/resources",
          "Resources for Better Lead Quality",
          description,
        )}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
        ])}
      />
      <Hero
        eyebrow="Resources"
        title="Tips for developing good paid advertising."
        subtitle={description}
        primaryCta={{ label: "Book a call", href: "/#free-audit-form" }}
        secondaryCta={{ label: "Blog", href: "/resources/blog" }}
      >
        <ResourceHeroCard />
      </Hero>

      <Section tone="white" eyebrow="Blog Posts" title="Latest blog and playbook resources." className="scroll-mt-28">
        <div id="latest" className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {latestArticles.map((post) => (
            <Link
              key={post.href}
              href={post.href}
              className="group flex flex-col rounded-sm border border-[#050505]/12 bg-white p-6 shadow-[0_18px_45px_rgba(5,5,5,0.06)] transition hover:-translate-y-1 hover:border-[#164E50] hover:shadow-[0_24px_60px_rgba(22,78,80,0.1)]"
            >
              <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-[#164E50]">
                <span className="rounded-full bg-[#EEF8EE] px-3 py-1">{post.category}</span>
                <time className="text-[#5f6877]" dateTime={post.updated ?? post.date}>{post.displayDate}</time>
              </div>
              <h3 className="mt-5 text-2xl font-black leading-tight tracking-[-0.02em]">{post.title}</h3>
              <p className="mt-4 text-base leading-7 text-[#4b4b4b]">{post.description}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#164E50] transition group-hover:gap-3">
                Article
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-8">
          <Link href="/resources/blog" className="inline-flex items-center gap-2 text-sm font-black text-[#164E50] transition hover:text-[#050505]">
            View blog articles
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Section>

      <ResourceSection
        id="guides"
        eyebrow="Resources"
        title="Access the most helpful resources first."
        items={guides}
        tone="light"
      />

      <PlanningGuides
        title="Access planning resources relevant to the next area of your paid advertising development."
        slugs={Object.keys(planningCopy.cards)}
        copy={planningCopy}
      />

      <CTASection
        eyebrow="Next"
        title="Would you like us to analyse your sales funnel?"
        text="Book a call and we will demonstrate to you where lead quality is being lost through your advertising, landing pages, measurement, CRM and nurturing."
        buttonLabel="Book a Call"
        buttonHref="/#free-audit-form"
      />
    </>
  );
}

function ResourceSection({
  id,
  eyebrow,
  title,
  items,
  tone = "white",
}: {
  id: string;
  eyebrow: string;
  title: string;
  items: ResourceGuide[];
  tone?: "white" | "light";
}) {
  return (
    <Section tone={tone} eyebrow={eyebrow} title={title} className="scroll-mt-28">
      <div id={id} className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="group rounded-sm border border-[#050505]/12 bg-white p-6 shadow-[0_18px_45px_rgba(5,5,5,0.06)] transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(5,5,5,0.09)]"
          >
            {item.type && <p className="text-xs font-black uppercase tracking-[0.16em] text-[#164E50]">{item.type}</p>}
            <h3 className="mt-8 text-3xl font-black leading-none tracking-normal">{item.title}</h3>
            <p className="mt-5 text-base leading-7 text-[#4b4b4b]">{item.description}</p>
            <span className="mt-8 inline-flex text-sm font-black text-[#164E50] transition group-hover:text-[#050505]">
              Resource
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}

function ResourceHeroCard() {
  const items = [
    { label: "Performance Marketing blog", href: "/resources/blog" },
    { label: "Lead Quality Checklist", href: "/resources/lead-quality-checklist" },
    { label: "Meta Ads", href: "/resources/meta-ads-for-service-businesses" },
    { label: "Google Ads", href: "/resources/google-ads-for-service-businesses" },
  ];
  return (
    <div className="rounded-[18px] border border-[#dfe6df] bg-[#fbfbf8] p-6 shadow-[0_22px_70px_rgba(15,23,42,0.06)]">
      <div className="grid gap-3">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-sm border border-[#050505]/12 bg-white px-4 py-3 text-sm font-semibold text-[#465163] transition hover:border-[#164E50] hover:text-[#164E50]"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
