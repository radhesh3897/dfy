import type { Metadata } from "next";
import Link from "next/link";
import { GoogleAdsServicePage } from "@/components/GoogleAdsServicePage";
import { PlanningGuides } from "@/components/PlanningGuides";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const faqs = [
  {
    question: "Which sectors do you work with?",
    answer:
      "We work with B2B and service businesses that rely on enquiries and sales calls. We build landing pages that explain the offer and help the right prospects take the next step.",
  },
  {
    question: "Do you help with anything beyond Google Ads?",
    answer:
      "Yes. We can build or improve your landing pages, set up CRM tracking, and help your team follow up. That gives us a view of what happens from the first click to the sale.",
  },
  {
    question: "What level of investment is required?",
    answer:
      "Your starting budget depends on search demand, competition, what a customer is worth, and how many leads your team can handle. In the audit, we check what your budget can realistically test.",
  },
  {
    question: "How is success assessed?",
    answer:
      "We report on qualified enquiries, booked appointments, and customer acquisition cost when sales data is available. Clicks and form submissions help us see where performance changes.",
  },
  {
    question: "Do you provide landing page support?",
    answer:
      "Yes. We check whether the page answers the search, explains the offer, and makes it easy to enquire. We can update the page when it falls short.",
  },
  {
    question: "How soon can we expect to see impact?",
    answer:
      "Early results depend on search volume, tracking, and how long your buyers take to decide. We review the first enquiries with your team and use what we learn to improve the campaign.",
  },
  {
    question: "Do you focus on improving lead quality?",
    answer:
      "Yes. We use CRM outcomes and sales notes to see which searches bring qualified leads. We use that feedback to refine targeting, bidding, and landing pages.",
  },
  {
    question: "What happens when we get started?",
    answer:
      "We review your account, landing pages, tracking, and sales process. Then we agree which searches to target and what to measure first.",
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
      <GoogleAdsServicePage faqs={faqs} planningGuides={
        <>
          <PlanningGuides
            title="Plan Search campaigns around buyer intent."
            slugs={Object.keys(guideCopy.cards)}
            copy={guideCopy}
          />
          <div className="container-wide pb-8 text-base leading-7 text-[#465163]">
            Start with our <Link className="font-medium text-[#164E50] underline underline-offset-4" href="/resources/google-ads-for-service-businesses">Google Ads guide for service businesses</Link>. If you are recruiting students, see how we connect campaigns to admissions in our <Link className="font-medium text-[#164E50] underline underline-offset-4" href="/services/edtech-lead-generation">EdTech lead generation service</Link>.
          </div>
        </>
      } />
    </>
  );
}
