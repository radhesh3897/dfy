import type { Metadata } from "next";
import { GoogleAdsServicePage } from "@/components/GoogleAdsServicePage";
import { PlanningGuides } from "@/components/PlanningGuides";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const faqs = [
  {
    question: "Which sectors do you work with?",
    answer:
      "DFY supports B2B and service businesses. We focus on sectors where there is importance placed upon lead quality, prompt lead follow-up and sales success. Our landing pages are designed for businesses wishing to boost quality lead generation rather than simply increase click-through rate.",
  },
  {
    question: "Is your remit limited to Google Ads?",
    answer:
      "No. In addition to managing Google Ads, we can also integrate this with landing pages, CRM monitoring, nurturing and sales intelligence. This enables the whole client acquisition function to be refined in a joined-up way.",
  },
  {
    question: "What level of investment is required?",
    answer:
      "This is influenced by factors including market, service value, search interest and sales flow. During audit we analyse whether existing or intended investment can effectively be used to generate valuable intelligence, before increasing investment.",
  },
  {
    question: "How is success assessed?",
    answer:
      "In addition to analysing click and form completion data, we evaluate quality leads, appointments, funnel intelligence, understanding of client acquisition costs and the quality of sales intelligence.",
  },
  {
    question: "Do you provide landing page support?",
    answer:
      "Yes. Search interest and landing page messaging alignment is an integral element of Google Ads. Should a landing page not correctly reflect search interest then we will advise and carry out conversion enhancements.",
  },
  {
    question: "How soon can we expect to see impact?",
    answer:
      "Generally, sufficient clarity for intelligence gathering is achieved once an account, landing pages and monitoring are suitably refined. However, DFY does not guarantee specific timescales or impact.",
  },
  {
    question: "Do you focus on improving lead quality?",
    answer:
      "Yes. This is a core area for DFY. We utilise quality lead, CRM, monitoring and sales intelligence to continually refine optimisation targets.",
  },
  {
    question: "What is involved in on-boarding?",
    answer:
      "Initial on-boarding includes account and funnel analysis, confirmation of monitoring suitability, sales flow evaluation, keyword and search interest analysis and definition of a refinement programme.",
  },
];

const guideCopy = {
  eyebrow: "Planning resources",
  linkLabel: "Access the resource →",
  cards: {
    "broad-phrase-exact-match-google-ads": {
      title: "Google Ads Broad, Phrase and Exact Match – A Guide to Lead Generation",
      description:
        "Analyse how Google Ads broad, phrase and exact match influence lead generation. Consider the impact of search interest and Smart Bidding along with negative matching and quality conversion monitoring in your refinement programme.",
    },
    "google-ads-search-terms-clinics": {
      title: "Google Ads Search Terms for Clinics – Identify Appointment Search Interest and Minimise Unwanted Clicks",
      description:
        "Analyse Google Ads search terms for clinics by service type, geographical area and appointment search interest. Apply a dental search interest worksheet, together with negative match and appointment outcome examples.",
    },
    "qualified-leads-vs-cost-per-lead-b2b": {
      title: "Understanding CPL, Quality Lead Cost and CAC for B2B",
      description:
        "Gain clear understanding of Cost Per Lead (CPL), quality lead cost and client acquisition cost (CAC). This resource contains easy to understand formulae, a rupee-based example and a hands-on quality lead reporting tool for B2B businesses.",
    },
  },
};

const googleAdsFaqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What Google Ads budget does a B2B service business need in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "For B2B service businesses in India, a minimum of ₹40,000 to ₹60,000 per month is needed to generate statistically meaningful data from Google Search Ads. Highly competitive keywords in sectors like legal, finance, and enterprise software may require ₹1,00,000 or more per month to compete effectively.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take for Google Ads to generate B2B leads in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "Google Ads for B2B lead generation typically produces first leads within 1 to 2 weeks of launch. Quality optimisation takes 30 to 60 days as negative keywords accumulate and bidding strategies learn from conversion data. Done For You runs a structured 90-day account ramp-up for all new Google Ads clients.",
      },
    },
    {
      "@type": "Question",
      name: "What is a good conversion rate for a B2B Google Ads landing page in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "A well-optimised B2B landing page for Google Ads in India should convert at 8 to 15 percent for high-intent search traffic. Below 5 percent typically indicates a mismatch between ad messaging and landing page content, or a form that asks for too much information upfront.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between Google Search Ads and Performance Max for B2B?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "Google Search Ads target users actively searching for specific keywords, giving you precise control over when your ad appears. Performance Max automates placement across Search, Display, YouTube, and Gmail using AI. For B2B lead generation, Done For You starts with Search campaigns for direct intent capture and introduces Performance Max only after Search is profitable.",
      },
    },
    {
      "@type": "Question",
      name: "How does Done For You reduce wasted spend on Google Ads?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "Done For You reduces wasted Google Ads spend through three methods: aggressive negative keyword management from day one, match type discipline starting with phrase and exact match before broad, and search term report reviews every 72 hours during the first 30 days. This typically reduces irrelevant clicks by 30 to 50 percent in the first month.",
      },
    },
  ],
};

export const metadata: Metadata = pageMetadata({
  title: "Google Ads Agency for High-Intent Service Leads",
  description:
    "DFY builds Google Ads systems that capture high-intent buyers, align landing pages with search intent, and connect campaign data to real sales outcomes.",
  path: "/services/google-ads",
  keywords: [
    "Google Ads agency",
    "Google Ads for service businesses",
    "PPC agency",
    "search ads agency",
    "high intent lead generation",
    "Google Ads lead quality",
  ],
});

export default function GoogleAdsPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema(
          "/services/google-ads",
          "Google Ads Agency for High-Intent Service Leads",
          "Done For You Google Ads service page for service businesses that need qualified search demand and clearer revenue measurement.",
        )}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "B2B Lead Generation Agency", path: "/b2b-lead-generation-agency" },
          { name: "Google Ads", path: "/services/google-ads" },
        ])}
      />
      <JsonLd
        data={serviceSchema({
          name: "Google Ads Management for Service Businesses",
          description:
            "Google Ads strategy, campaign structure, landing page alignment, tracking, and lead quality optimization for service businesses.",
          path: "/services/google-ads",
          serviceType: "Google Ads management",
        })}
      />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={googleAdsFaqPageSchema} />
      <GoogleAdsServicePage faqs={faqs} planningGuides={
        <PlanningGuides
          title="Link search interest to impactful lead generation."
          slugs={Object.keys(guideCopy.cards)}
          copy={guideCopy}
        />
      } />
    </>
  );
}
