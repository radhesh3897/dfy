import type { Metadata } from "next";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { Cite, SourceList } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/crm-tracking-setup-for-service-businesses";
const title = "Creating a closed loop for service companies using online adverts";
const description = "Most service companies that advertise online do not currently have a closed loop CRM. Below shows how to create this so that advertising can analyse and learn from actual selling success and not just form fills.";
const published = "2026-06-20";
const updated = "2026-12-03";

export const metadata: Metadata = pageMetadata({ title, description, path });

const contents = [
  { id: "why-form-fill-tracking-is-not-enough-for-service-businesses", label: "Limitations of form fills" },
  { id: "step-1-choose-a-crm-and-set-up-your-lead-pipeline-stages", label: "Establish a CRM and define stages" },
  { id: "step-2-tag-every-lead-with-its-ad-source", label: "Attribute a source to each lead" },
  { id: "step-3-send-qualified-lead-events-back-to-meta-and-google", label: "Relay qualified lead information to Meta and Google" },
  { id: "step-4-build-a-weekly-review-rhythm-using-crm-data", label: "Create a regular weekly analysis process using CRM data" },
  { id: "what-the-data-says-about-closed-loop-tracking", label: "Insights from closed loop tracking" },
  { id: "common-questions-about-crm-tracking-for-paid-ads", label: "Typical queries" },
  { id: "sources", label: "Sources" },
];

const faqs = [
  {
    question: "Which CRM should I use for tracking?",
    answer: "Opt for a CRM that fulfils your requirements for stages, source, owner, de-dupe and analysis functionality. Ease of team usage and data quality are key considerations even if there is not a defined minimum level of leads.",
  },
  {
    question: "What stages should I track?",
    answer: "Generally track new lead, to be contacted/qualified, qualified lead, opportunity and customer/lost stages. Again, tailor these to your business. Ensure that leads to be contacted are treated differently to definitively poor-fit leads.",
  },
  {
    question: "Does utilising a CRM automatically result in better leads?",
    answer: "No. Although good quality data can be analysed to both assess and enhance effectiveness, lead quality is also affected by the proposition, advertising, qualification and sales response.",
  },
  {
    question: "How can I effectively compare the performance of campaigns?",
    answer: "Apply the same qualification process, spending criteria, lead group and sales response period. Include leads to be contacted, de-duped leads and customers within the analysis. Performance should therefore not simply be analysed based on form fill numbers alone.",
  },
];

const sources = [
  { label: "$3.10 returned for every dollar spent on CRM – Nucleus Research (2023)", href: "https://nucleusresearch.com/research/single/crm-returns-3-10-per-dollar-spent/" },
  { label: "Data to results – data driven attribution – Google (2022)", href: "https://blog.google/products/ads-commerce/turning-data-into-results-with-data-driven-attribution/" },
  { label: "Meta predicts $10 billion cost from Apple iOS privacy update this year – CNBC (2022)", href: "https://www.cnbc.com/2022/02/02/facebook-says-apple-ios-privacy-change-will-cost-10-billion-this-year.html" },
  { label: "Lead nurturing stats (Forrester) – HubSpot", href: "https://blog.hubspot.com/blog/tabid/6307/bid/30901/30-thought-provoking-lead-nurturing-stats-you-can-t-ignore.aspx" },
];

const relatedArticles = [
  {
    href: "/resources/blog/crm-based-optimization-meta-ads-b2b",
    title: "CRM Optimisation – Optimise Against SQLs and Not Form Fills",
    description: "Optimising Meta advertising with a CRM enables the algorithm to recognise and target good-fit buyers rather than form fillers. Find out why and how to implement this.",
  },
  {
    href: "/resources/blog/clinic-landing-page-conversion",
    title: "Clinic – Landing pages",
    description: "Design clinic landing pages to accurately represent your offering and to enable people to book appointments. Assess leads, then allow bookings and analyse attendance.",
  },
  {
    href: "/resources/blog/google-ads-search-terms-clinics",
    title: "Google Ads search terms",
    description: "Investigate search terms relating to clinics, including by service, geography and reason for appointment. This should be analysed in conjunction with worksheets, negative keywords and conversion data.",
  },
];

export default function CrmTrackingSetupArticle() {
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
      category={"CRM & tracking"}
      summary={"Create a closed loop to show how leads are sourced, qualified and sold. Establish CRM stages and attribute sources. Check data accuracy and then analyse it to inform and enhance your advertising."}
      labels={{
        categoryEyebrow: "CRM & tracking – DFY Journal",
        quickAnswer: "Summary",
        exploreGuide: "Read the guide",
        contents: "Below",
        contentsNumberSuffix: ".",
        relatedHeading: "Continue",
        ctaEyebrow: "Contact us",
        previousArticleLabel: "Previous article",
        previousArticleTitle: "Landing Page Conversion Rates – India",
        nextArticleHeaderLabel: "Next",
        nextArticleLabel: "Next article",
        nextArticleTitle: "Enhancing Meta Ad Leads Quality",
        byline: {
          author: "Radhesh Agrawal",
          role: "Founder – Done For You",
          publishedDate: "20th June 2026",
          updatedLabel: "Last updated",
          updatedDate: "18th October 2026",
          updatedDateTime: "2026-10-18",
        },
      }}
      ctaTitle={"Discuss CRM and tracking"}
      ctaText={"Book a call to discuss your present tracking, CRM and sales response procedures."}
      ctaLabel={"Book call"}
    >
      <BlogSection id={contents[0].id} title={"01. Limitations of form fills"}>
        <p>Whilst a form fill can be used to show someone has enquired about your company, it does not state if they are a good fit or go on to purchase. CRM stages allow you to see this.</p>
        <p>Before deciding which advertising to further develop, relate leads to sales dialogue, opportunities and customers. Even though a CRM can be used to create a closed loop, data must be of good quality for this to be effective.</p>
      </BlogSection>

      <BlogSection id={contents[1].id} title={"1. Establish a CRM and define stages"}>
        <p>Use a CRM that is easy for your team to update. Ideally the CRM has source, stage, owner, de-duplication and analysis/export functionality.</p>
        <ul className="list-disc space-y-3 pl-5 marker:text-[#164E50]">
          <li>New lead - Enquiry has been made and allocated.</li>
          <li>To be contacted/qualified - Enquiry is yet to be dealt with.</li>
          <li>Qualified - Lead satisfies defined buying criteria.</li>
          <li>Opportunity - Genuine selling opportunity is in progress.</li>
          <li>Customer / lost - Customer or loss has been entered along with associated details.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[2].id} title={"2. Attribute a source to each lead"}>
        <p>All of your CRM leads should be attributed to the advertising campaign, set and advert. For web form leads, this information is obtained via UTM codes added to your landing page URL. With Meta Lead Ads, you must use the hidden fields function to automatically input the campaign and ad set name into the form.</p>
        <p>Basic UTM codes for advertising are: utm_source (either ‘meta’ or ‘google’); utm_medium (usually ‘cpc’); utm_campaign (name of advertising campaign); utm_content (name of advertisement). Enter these into your advertising URL creator and then input them into hidden form fields. This ensures that source data is automatically populated for each CRM lead.</p>
        <p>Having attributed sources allows you to analyse CPLs for different campaigns, ad sets and creatives. Equally importantly, you can analyse qualified CPLs by contrasting the sources of qualified and total leads. It is this figure that should underpin your budgeting.</p>
      </BlogSection>

      <BlogSection id={contents[3].id} title={"3. Relay qualified lead information to Meta and Google"}>
        <p>Establish a regular time to analyse data depending on the number of leads and how long it takes to qualify them. Evaluate spending, speed of response, outstanding leads, qualification rate, CPQL, opportunities and customers.</p>
        <p>While assessing performance, analyse like lead groups and sales response periods. Avoid labelling leads yet to be responded to as automatically being poor quality, and do not assume a specific percentage increase in performance will occur by implementing a CRM.</p>
      </BlogSection>

      <BlogSection id={contents[4].id} title={"4. Create a regular weekly analysis process using CRM data"}>
        <p>Good quality source, stage and timing information, alongside effective relaying of data are fundamental for a good closed loop. <Cite href="https://support.google.com/google-ads/answer/11459091?hl=en">Google Ads has facilities for defining qualified and converted leads</Cite>.</p>
        <p>Whilst general research into CRM ROI and/or attribution relates to wider CRM systems and samples, it does not predict the ROI of this particular closed loop tracking.</p>
      </BlogSection>

      <BlogSection id={contents[5].id} title={"Insights from closed loop tracking"}>
        <p>There is much evidence demonstrating the value of closed loops. For every dollar invested in a CRM, <Cite href={sources[0].href}>3.10 dollars is returned</Cite> (Nucleus Research, 2023). Furthermore, those advertisers who move to data driven attribution report an <Cite href={sources[1].href}>average 6% increase in conversions</Cite> (Google).</p>
        <p>Since Apple implemented App Tracking Transparency and digital browser tracking has become less reliable, the effect of this has been significant. Meta estimates that it has cost <Cite href={sources[2].href}>10 billion dollars in 2022</Cite> – precisely why it is important to relay CRM data server side using CAPI to re-establish the tracking signal.</p>
        <p>Furthermore, relaying qualified leads data has an added value. Excellent lead nurturing leads to <Cite href={sources[3].href}>50% more sales qualified leads at 33% less cost</Cite> (Forrester).</p>
      </BlogSection>

      <BlogSection id={contents[6].id} title={"Typical queries"}>
        <FAQ faqs={faqs} />
      </BlogSection>

      <BlogSection id={contents[7].id} title={"Sources"}>
        <SourceList sources={sources} />
      </BlogSection>
    </BlogArticle>
  );
}
