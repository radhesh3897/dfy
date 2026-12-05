import type { Metadata } from "next";
import Link from "next/link";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { BlogComparisonTable } from "@/components/BlogComparisonTable";
import { SourceList } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/b2b-lead-generation-benchmarks-india";
const title = "B2B lead generation benchmarks – India 2026";
const description = "What is considered a good cost per lead and conversion rate for B2B lead generation? Which costs are relevant in different sectors and how can robust comparisons be made. A reference can be helpful, but will not dictate what a B2B campaign should aim to achieve in India.";
const published = "2026-06-13";
const updated = "2026-12-05";

export const metadata: Metadata = pageMetadata({ title, description, path });

const contents = [
  { id: "what-is-a-good-cpl-for-b2b-lead-generation-in-india", label: "Good CPLs for B2B lead generation in India" },
  { id: "meta-ads-cpl-benchmarks-by-sector-in-india", label: "Meta Ads – CPL benchmarks by sector in India" },
  { id: "google-ads-cpl-benchmarks-for-b2b-service-businesses-india", label: "Google Ads – CPL benchmarks for B2B service providers in India" },
  { id: "what-conversion-rate-should-a-b2b-landing-page-achieve", label: "Appropriate conversion rate for B2B landing pages" },
  { id: "how-much-ad-spend-does-a-b2b-service-business-need-to-generate-consistent-leads", label: "What level of ad spend is appropriate for a B2B service provider to sustain lead generation?" },
  { id: "what-is-a-good-lead-to-call-rate-for-b2b-paid-ads", label: "Appropriate call rate from B2B paid advertising" },
  { id: "what-the-data-says-about-benchmarks", label: "Insights on benchmarks" },
  { id: "what-benchmark-questions-should-b2b-teams-ask-before-scaling", label: "Benchmarking considerations for B2B expansion" },
  { id: "sources", label: "References" },
];

const sectorRows = [
  ["Education", "Programme suitability, student eligibility, and openness to discussing charges."],
  ["B2B SaaS", "Company suitability, application, decision maker and assessment progress."],
  ["Real Estate", "Location, spending, time frame and viewings."],
  ["Professional services", "Appropriateness, extent and involvement of decision makers. Plus commercial suitability."],
];

const faqs = [
  {
    question: "Are there robust general CPL benchmarks that apply to India?",
    answer: "No single figure covers every industry, offer, channel, and qualification definition. This guide explains how to build a working baseline; it does not claim a verified India-wide campaign dataset.",
  },
  {
    question: "Should I benchmark CPL or CPQL?",
    answer: "Use CPL to understand enquiry costs and CPQL to understand the cost of leads meeting your qualification rule. Review customers and acquisition costs before judging overall value.",
  },
  {
    question: "How do I work out CPQL?",
    answer: "Divide advertising spend by qualified leads attributed to that spend. In an illustrative example, ₹1,00,000 divided by 50 qualified leads gives ₹2,000 CPQL.",
  },
  {
    question: "How do I apply referenced works?",
    answer: "Check their year, geography, sample, and conversion definition. Use them to form hypotheses, then assess your own qualified-lead and customer outcomes.",
  },
];

const sources = [
  { label: "Average landing page conversion rates Unbounce (2024)", href: "https://unbounce.com/average-conversion-rates-landing-pages/" },
  { label: "What is a good conversion rate? WordStream", href: "https://www.wordstream.com/blog/ws/2014/03/17/what-is-a-good-conversion-rate" },
  { label: "Aligning to customer obsessed growth engine Forrester (2023)", href: "https://www.forrester.com/press-newsroom/customer-obsessed-growth-engine-alignment/" },
  { label: "The Short Life of Online Sales Leads Harvard Business Review (2011)", href: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" },
];

export default function B2BLeadGenerationBenchmarksIndiaArticle() {
  return (
    <BlogArticle
      path={path}
      title={title}
      description={description}
      category="Benchmarks"
      published={published}
      updated={updated}
      summary={"Relate your cost per lead to your qualification, closing and customer economics. Although references are useful, they will not determine the ideal performance of a B2B campaign within India."}
      contents={contents}
      faqs={faqs}
      labels={{
        quickAnswer: "A short summary",
        exploreGuide: "Continue reading",
        contents: "Below",
        byline: {
          author: "Radhesh Agrawal",
          role: "Founder – Done For You",
          publishedDate: "13th June 2026",
          updatedDate: "5th December 2026",
          updatedLabel: "Last updated",
        },
      }}
      ctaTitle={null}
    >
      <BlogSection id={contents[0].id} title={contents[0].label}>
        <p>An ideal CPL relates to your customer economics. Using a defined lead flow, analyse your ad spend, qualification rate and then cost per qualified lead. Finally relate this to your customer base. Low CPLs are not automatically indicative of a profitable performance.</p>
        <p>Before benchmarking, decide whether you wish to include all form entries, confirmed contacts, marketing qualified and/or sales qualified leads.</p>
      </BlogSection>

      <BlogSection id={contents[1].id} title={contents[1].label}>
        <p>Whilst average CPLs are informative, they ignore the differing nature of products and qualification processes. Instead, relate performance to what your sales team can confirm.</p>
        <BlogComparisonTable
          labelledBy={`${contents[1].id}-heading`}
          headers={["Sector", "Appropriate qualification criteria"]}
          rows={sectorRows}
          compact
        />
      </BlogSection>

      <BlogSection id={contents[2].id} title={contents[2].label}>
        <p>Alongside analysing keyword relevance, assess lead quality. Brand, unbranded, competitive and general searches are often driven by differing objectives and at varying cost. Combining these can therefore distort understanding of performance.</p>
        <p>Utilise your own account’s historical information on qualified leads and customers when determining a baseline. An international dollar-based benchmark will not dictate the ideal cost for a campaign in India.</p>
      </BlogSection>

      <BlogSection id={contents[3].id} title={contents[3].label}>
        <p>There are several forms of conversion including downloading, enquiring, qualifying and reserving a consultation. Break down conversion rates by product, referral source and device type.</p>
        <p>There is no singular conversion rate which all B2B companies should strive for. Undertake comparative analysis of similar landing pages and analyse if variations in conversion rates impact CPQL and customer generation positively.</p>
      </BlogSection>

      <BlogSection id={contents[4].id} title={contents[4].label}>
        <p>Calculate a trial budget based on anticipated click costs. This should also take into consideration conversion expectations, the number of trials planned and the amount you are prepared to financially commit. Clearly communicate and regularly analyse your underlying assumptions as you receive real-world data.</p>
        <p>Neither a minimum budget nor a 90 day period will always provide sufficient data or maintain a steady lead flow. Factors such as account development, market appetite and sales process affect what can be learnt.</p>
      </BlogSection>

      <BlogSection id={contents[5].id} title={contents[5].label}>
        <p>Clarify if a call refers to initiation, connection, reservation or attendance. Then analyse this for the same lead flow over a defined post-engagement period.</p>
        <p>When a call rate varies, analyse address details, reply speed, qualification status and product alongside advertising to understand if this is solely due to advertising factors.</p>
        <h3 id="dfy-march-to-june-results">Done For You’s March–June results</h3>
        <p>From March to June, Done For You recorded 372 enquiries, of which 72% qualified. We recorded 103 sales calls and onboarded 17 clients at an average monthly retainer of ₹47,000.</p>
        <p>See the <Link href="/b2b-lead-generation-agency#march-to-june-results">March–June results on our B2B lead generation page</Link> and the <Link href="/b2b-lead-generation-agency#weekly-lead-generation-report">sample weekly report</Link> for how to track these stages week by week.</p>
      </BlogSection>

      <BlogSection id={contents[6].id} title={contents[6].label}>
        <p>Useful reference material can provide background. However, analyse the region, date, sector representation and conversion understanding adopted within the referenced work to ensure its relevance to your strategy.</p>
        <p>Note that this document does not contain independently sourced data concerning DFY or India CPLs. Form your own benchmark by analysing your account performance. Ensure that you explicitly state any strategic assumptions.</p>
      </BlogSection>

      <BlogSection id={contents[7].id} title={contents[7].label}>
        <FAQ faqs={faqs} />
      </BlogSection>

      <BlogSection id={contents[8].id} title={contents[8].label}>
        <SourceList sources={sources} />
      </BlogSection>
    </BlogArticle>
  );
}
