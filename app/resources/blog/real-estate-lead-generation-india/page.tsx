import type { Metadata } from "next";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { Cite, SourceList } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/real-estate-lead-generation-india";
const title = "Real Estate Lead Generation";
const description = "How to acquire good quality buyer leads via Meta and Google Ads and increase viewings and sales.";
const published = "2026-06-27";
const updated = "2026-12-03";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  keywords: [
      "real estate lead generation india",
      "real estate leads meta ads",
      "property lead generation",
      "real estate google ads india",
      "qualified real estate leads",
  ],
});

const contents = [
  { id: "why-real-estate-is-such-a-competitive-paid-ads-category-in-india", label: "Why real estate is highly competitive for advertising" },
  { id: "which-channel-should-you-start-with-meta-ads-or-google-ads", label: "Should I advertise on Meta or Google?" },
  { id: "how-to-qualify-real-estate-leads-before-sales-wastes-time-on-them", label: "How to pre-qualify real estate leads to ensure sales time is used efficiently" },
  { id: "why-follow-up-speed-decides-who-wins-the-site-visit", label: "Why quick post-enquiry communication increases the chances of securing a property viewing" },
  { id: "what-the-data-says-about-real-estate-lead-generation-in-india", label: "Data insights on real estate lead generation" },
  { id: "common-questions-about-real-estate-lead-generation-in-india", label: "Frequently asked questions in relation to real estate lead generation" },
  { id: "sources", label: "Sources" },
];

const faqs = [
  {
    question: "What is the typical cost per real estate lead in India?",
    answer: "Typically, the cost to fill in a Meta Ads enquiry form for residential real estate in India is between ₹300 and ₹800. As Google Search leads come from those with stronger intent, they tend to cost more. However, it is the cost of acquiring a viewing that is key, not the enquiry form cost. A lead costing ₹600 that subsequently secures a viewing is therefore preferable to one costing ₹150 that is never even contacted.",
  },
  {
    question: "Should I advertise on Meta or Google for real estate leads in India?",
    answer: "Both should be used but for differing reasons. Google Search identifies those already seeking a particular geography, project or brand, and so tends to attract those with stronger intent. Meta advertising engages people at an earlier stage and, as noted above, is more economical at scale. It is particularly appropriate for new launches, to stimulate demand and to re-engage people who have viewed a project page but have not yet enquired. Typically, developers begin by advertising on Google to address immediate demand and then deploy Meta to further scale their advertising.",
  },
  {
    question: "How do you pre-qualify real estate leads?",
    answer: "Establish a buyer’s budget, preferred geography, timeframe and desire to occupy or invest in a property. Include 2-3 of these in an enquiry form and qualify the remainder during the initial sales call. Ideally, this will allow you to distinguish keen buyers from general browsers and so optimise the sales team’s viewing time.",
  },
  {
    question: "How quickly should you communicate with a real estate lead?",
    answer: "Ideally, within 5 minutes. Typically, people complete multiple enquiry forms for real estate in one session. So, again, generally the first developer to communicate will dominate. Significantly boosting the likelihood of securing a viewing is to reply to an enquiry with a WhatsApp message within 2 minutes and then to make a call within an hour.",
  },
  {
    question: "What monthly advertising expenditure should a real estate developer incur in India?",
    answer: "Spend enough to consistently acquire good quality leads. Usually, this equates to a minimum of ₹75,000 to ₹2,00,000 per project per month. Although lower advertising expenditure can also be utilised, learning is slower as it takes longer to accumulate sufficient leads to assess their quality.",
  },
];

const sources = [
  { label: "Indian Real Estate: A Decade from Now - Knight Frank + CII (2024)", href: "https://www.cii.in/PressreleasesDetail.aspx?id=79638" },
  { label: "The Role of Real Estate in ViksitBharat @2047 - KPMG and NAREDCO (2026)", href: "https://assets.kpmg.com/content/dam/kpmgsites/in/pdf/2026/02/the-role-of-real-estate-in-viksitbharat-2047.pdf" },
  { label: "Internet influences over 50% of real estate buying decisions - Google India + Zinnov (2014)", href: "http://www.smetimes.in/smetimes/news/industry/2014/Jun/19/internet-influences-over-50-pc-real-estate-buying-decisions.html" },
  { label: "2026 Google Ads Benchmarks (Real Estate) - WordStream", href: "https://www.wordstream.com/blog/2026-google-ads-benchmarks" },
];

const relatedArticles = [
  {
    href: "/resources/blog/clinic-landing-page-conversion",
    title: "Clinic",
    description: "Ensure your clinic landing page is relevant and enables people to book appointments. Include qualification, booking and viewing assessment facilities.",
  },
  {
    href: "/resources/blog/google-ads-search-terms-clinics",
    title: "Google Ads search terms – investigating relevant and irrelevant searches for a clinic",
    description: "Investigate search terms relating to a clinic, by service, geography and appointment type. This should be done in conjunction with a worksheet, negative keywords and conversion data.",
  },
  {
    href: "/resources/blog/broad-phrase-exact-match-google-ads",
    title: "Utilising Google Ads broad, phrase and exact match for lead generation",
    description: "Understand how the various match types work. Consider how search intent, Smart Bidding and negative keyword application affect results, and how best to assess quality in your testing.",
  },
];

export default function RealEstateLeadGenerationIndiaArticle() {
  return (
    <BlogArticle
      path={path}
      title={title}
      description={description}
      published={published}
      updated={updated}
      contents={contents}
      faqs={faqs}
      relatedArticles={relatedArticles}
      category={"Real Estates"}
      summary={"Define the property, geography and buyer type for which you wish to receive leads. Qualify by budget, timeframe, financial preparedness and interest in viewing. Match the effectiveness of advertising spend to viewings and sales by maintaining good post-enquiry communication."}
      labels={{
        categoryEyebrow: null,
        quickAnswer: "Summary",
        exploreGuide: null,
        contents: "Overview",
        relatedHeading: "Continue",
        ctaEyebrow: "Contact Done For You",
        previousArticleLabel: "Previous Article",
        previousArticleTitle: "Do Meta and Google Partner Badges Really Matter?",
        nextArticleHeaderLabel: "Next Article",
        nextArticleLabel: "Next Article →",
        nextArticleTitle: "B2B SaaS Lead Generation",
        byline: {
          author: "Radhesh Agrawal",
          role: "Founder - Done For You",
          publishedLabel: "Published:",
          publishedDate: "June 27, 2026",
          updatedLabel: "Revised:",
          updatedDate: "October 18, 2026",
          updatedDateTime: "2026-10-18",
        },
      }}
      ctaTitle={"Assess your property enquiry pathway"}
      ctaText={"We will analyse your advertising targeting, landing page, qualification and post-enquiry communication to identify where your viewings may be slipping away."}
      ctaLabel={"Book a call"}
    >
      <BlogSection id={contents[0].id} title={contents[0].label}>
        <p>India’s real estate market is predicted by <Cite href={sources[0].href}>Knight Frank and CII</Cite> to grow to US$1.5 trillion by 2034 from c.US$482 billion in 2023. Another analysis by <Cite href={sources[1].href}>KPMG and NAREDCO</Cite> predicts that it will reach ₹88 lakh crore by 2030.</p>
        <p>As this is a highly sought-after industry, competition for a given buyer is high. Most developers and brokers vie for space on the same websites and Meta and Google advertisements. Success is generally determined by better and speedier qualification and post-enquiry communication, not by greater advertising spend.</p>
      </BlogSection>

      <BlogSection id={contents[1].id} title={contents[1].label}>
        <p>Google Search is used by people seeking properties in a given geography, for a particular project or brand. Searchers have already shown strong intent so tend to be further along in their buying journey. Commence advertising on Google if there is genuine search interest for your geography and/or property type.</p>
        <p>Compared to Google, Meta advertising communicates with potential buyers even before they search. It also has lower costs at scale. This is suitable for use in new launches, for generating interest and for re-engaging those who have viewed a project page but have not yet enquired. Typically, developers advertise on Google to meet existing demand and then use Meta to further scale, after ensuring good tracking data is in place.</p>
      </BlogSection>

      <BlogSection id={contents[2].id} title={contents[2].label}>
        <p>To make real estate leads valuable, you must understand a buyer’s budget, desired geography, timeframe and whether they wish to occupy or invest in the property. Include 2-3 of these areas in an enquiry form and qualify the remaining aspects during the initial sales call.</p>
        <p>Limit enquiry form queries. Simply gather enough information to exclude unsuitable leads. Sales can then further qualify leads. Ideally, you wish to reduce the number of leads, identifying those most likely to buy.</p>
      </BlogSection>

      <BlogSection id={contents[3].id} title={contents[3].label}>
        <p>Many buyers will typically approach multiple developers. Usually, the first developer to communicate will dominate the dialogue. Sending a WhatsApp and then making a call within an hour of receiving an enquiry, greatly enhances the prospects of securing a viewing ahead of rival developers.</p>
        <p>Often, the greatest waste of advertising money occurs post-enquiry. Although the advertising is effective and leads are successfully generated, there is frequently a four hour delay before somebody even contacts the developer. Often, it is more economical and quicker to improve post-enquiry processes than to increase advertising expenditure.</p>
      </BlogSection>

      <BlogSection id={contents[4].id} title={contents[4].label}>
        <p>Prospective buyers extensively investigate properties online. As far back as 2014, <Cite href={sources[2].href}>Google India and Zinnov</Cite> identified that more than 50% of real estate purchases were impacted by online research. This proportion has continued to rise.</p>
        <p>Worldwide, Google Ads’ typical conversion rate for real estate is 3.70%. (<Cite href={sources[3].href}>WordStream, 2026</Cite>). Again, this should act as a general guide for your landing page, not an indicative cost for India. The dollar values in this report relate to the USA.</p>
      </BlogSection>

      <BlogSection id={contents[5].id} title={contents[5].label}>
        <FAQ faqs={faqs} />
      </BlogSection>

      <BlogSection id={contents[6].id} title={contents[6].label}>
        <SourceList sources={sources} />
      </BlogSection>
    </BlogArticle>
  );
}
