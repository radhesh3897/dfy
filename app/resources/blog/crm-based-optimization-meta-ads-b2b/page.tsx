import type { Metadata } from "next";
import Link from "next/link";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { Cite, SourceList } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/crm-based-optimization-meta-ads-b2b";
const title = "CRM Based Meta Ads Optimisation – Why agencies should focus on sales not leads";
const description = "Meta ads can be optimised based on sales. Rather than maximising form fills, the algorithm identifies who is likely to buy. Here is why and how.";
const published = "2026-06-27";
const updated = "2026-12-03";

export const metadata: Metadata = pageMetadata({ title, description, path });

const contents = [
  { id: "the-real-problem-you-are-optimizing-for-the-wrong-event", label: "Identifying the issue – incorrect event being optimised" },
  { id: "what-closing-the-loop-actually-means", label: "Understanding loop closure" },
  { id: "the-mechanics-in-plain-english-meta-and-google", label: "How it works (Meta and Google)" },
  { id: "what-to-feed-back-and-why-values-matter", label: "What to report and why value is important" },
  { id: "what-you-need-in-place-before-any-of-this-works", label: "What needs to be in place for this to function" },
  { id: "the-data-case-for-optimizing-on-outcomes", label: "Why sales based optimisation is good for data" },
  { id: "how-to-tell-whether-your-agency-already-does-this", label: "How to see if your agency currently undertakes sales based optimisation" },
  { id: "common-questions-about-crm-based-optimization", label: "Frequently asked questions about CRM based meta ads optimisation" },
  { id: "sources", label: "References" },
];

const faqs = [
  {
    question: "What is CRM based meta ads optimisation?",
    answer: "Optimisation occurs when sales related data is reported from your CRM to the ad platform. This instructs the algorithm to optimise for sales qualified leads and sales. Meta and Google can then recognise which leads progress to opportunities and will increasingly target those individuals that resemble customers. Thus, loop closure is achieved and ad expenditure is more effectively related to sales.",
  },
  {
    question: "How do I report CRM data to Meta?",
    answer: "Your CRM is integrated with Meta (either through the Conversions API or an offline events upload). Lead stage information (such as qualified lead, opportunity and closed won) is then reported. Using the Facebook lead ID and hashed contact details, Meta can link reported events back to relevant leads. Finally, a ‘Conversion Leads’ objective is selected and so Meta can optimise for these later lead stages.",
  },
  {
    question: "What is offline conversion tracking?",
    answer: "Offline conversion tracking is used to report non-browser based events such as when a sales person qualifies or closes a sale within your CRM. The ad platform can then analyse this information which cannot be obtained through a browser pixel. Within B2B, this is how Meta recognises the profile of a true customer.",
  },
  {
    question: "Should I optimise my ads for leads or sales qualified leads?",
    answer: "If your objective is to boost sales then optimise for sales qualified leads. Optimising for form fills encourages the algorithm to target more form fillers. However, many of these will not go on to buy. Optimising for sales qualified leads enables the algorithm to target people who are nearer to your ideal customer profile.",
  },
  {
    question: "What is the Conversions API?",
    answer: "This is Meta’s server-to-server reporting tool which allows data to be directly reported from your systems including CRM. Compared to browser pixels, it is a more robust reporting method. It is also essential for reporting CRM lead stages. Google provides a similar facility through its offline conversion import and enhanced conversions for leads functionality.",
  },
  {
    question: "What needs to be in place for this to function?",
    answer: "Clearly defined CRM lead stages must exist. There should also be a documented definition of a qualified lead. Finally, appropriate technology must be available to track leads and relate them to ad clicks. Without a unified definition of qualified, the algorithm will receive poor information. Again, predominantly this is an operations issue.",
  },
];

const sources = [
  { label: "Meta Business Help Centre, Set up your CRM for qualified leads.", href: "https://www.facebook.com/business/help/279369167153556" },
  { label: "Google, Turning data into results with data-driven attribution – Global.", href: "https://blog.google/products/ads-commerce/turning-data-into-results-with-data-driven-attribution/" },
  { label: "Nucleus Research, CRM returns $3.10 per dollar spent (2023) – US/Global.", href: "https://nucleusresearch.com/research/single/crm-returns-3-10-per-dollar-spent/" },
  { label: "Growth Room, B2B Ads offline conversions study.", href: "https://www.growthroom.co/en/etudes-marketing-digital/b2b-ads-2026-playbook-when-managing-offline-conversions-becomes-essential" },
];

const relatedArticles = [
  {
    href: "/resources/blog/whatsapp-lead-nurture-service-businesses",
    title: "WhatsApp Lead Nurture for Service Businesses",
    description: "Within India, WhatsApp can be utilised effectively by service businesses to efficiently follow-up with enquirers. Here is how to establish an effective nurture process to turn Meta Ads enquirers into appointment bookers.",
  },
  {
    href: "/resources/blog/how-to-improve-lead-quality-meta-ads",
    title: "How to enhance lead quality from Meta Ads",
    description: "Generally, lead quality can be enhanced. Within India, there are particular methods which can be employed to improve lead quality for B2B service businesses.",
  },
  {
    href: "/resources/blog/crm-tracking-setup-for-service-businesses",
    title: "Setting Up CRM Tracking for Service Businesses Advertising",
    description: "For the majority of service businesses advertising, there is no CRM loop closure. Below I set out how to establish this so that your ad campaigns can effectively utilise real sales information – rather than just form fill data.",
  },
];

const articleLink = "font-medium text-[#164E50] underline decoration-[#CDEECD] underline-offset-4 transition hover:text-[#103D3F]";

export default function CrmBasedOptimizationMetaAdsB2bArticle() {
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
      category={"B2B Meta Ads"}
      summary={"CRM based Meta ads optimisation links ad enquirers to leads, opportunities and customers. Good lead stage and event information can then be used for reporting and (where possible) to further optimise."}
      labels={{
        journalLabel: "Journal",
        categoryEyebrow: "B2B Meta Ads",
        quickAnswer: "Simple answer",
        exploreGuide: "Read this guide",
        contents: "Below are the sections covered:",
        relatedHeading: "Continue reading",
        ctaEyebrow: "Contact US",
        previousArticleLabel: "<< Previous Article",
        previousArticleTitle: "Does your B2B Ads Agency Need Industry experience?",
        nextArticleHeaderLabel: "Next Article",
        nextArticleLabel: "Next Article >>",
        nextArticleTitle: "How to Assess a Marketing Agency’s Case Studies",
        byline: {
          author: "Radhesh Agrawal",
          role: "Founder at Done For You",
          publishedDate: "27 June 2026",
          updatedLabel: "Revised",
          updatedDate: "18 October 2026",
          updatedDateTime: "2026-10-18",
        },
      }}
      ctaTitle={"Establish CRM integration for campaign decision making"}
      ctaText={"We will investigate whether your Meta ad campaigns are currently optimising for form fills or sales qualified leads and demonstrate how to establish loop closure with your CRM."}
      ctaLabel={"Book call"}
    >
      <BlogSection id={contents[0].id} title={"Identifying the issue – incorrect event being optimised"}>
        <p>Whilst Meta and Google do not understand your business, they do understand events and will create a profile based on behaviour patterns. If the only event reported is a form fill, then the algorithm will identify and seek out people who tend to complete forms.</p>
        <p>Unfortunately in B2B, these are often not the people who are most likely to buy. Individuals such as browsers, students, competitors and tyre kickers are all low cost form fillers and so are favoured by the algorithm. Although the cost per lead appears good, the cost to buy a customer is often poorer.</p>
        <p>Poor cost per lead and disgruntled sales personnel are frequently seen together. I have written at length about this in my blog post ‘<Link href="/resources/blog/qualified-leads-vs-cost-per-lead-b2b" className={articleLink}>Qualified leads vs cost per lead</Link>’. Unfortunately, it is often not the cost per lead figure that is key to your bottom line.</p>
      </BlogSection>

      <BlogSection id={contents[1].id} title={"Understanding loop closure"}>
        <p>Loop closure involves Meta identifying what happens to leads after they leave your form. For example, was the lead qualified, turned into an opportunity and/or closed? Currently, for the majority of accounts, this information is not reported and so Meta continues to optimise in the dark.</p>
        <p>Reporting this information enables Meta to recognise that people who turn leads into opportunities share common characteristics. It will then begin to favour these individuals, and so optimises accordingly. Rather than optimising for form fills, you are now optimising for sales.</p>
        <p>There are two elements to loop closure. Firstly, leads are sent from Meta to your CRM. Secondly, and most commonly missed by people, updates are sent from your CRM back to Meta. This is what is crucial.</p>
      </BlogSection>

      <BlogSection id={contents[2].id} title={"How it works (Meta and Google)"}>
        <p>For Meta, your CRM is integrated and lead stage information is sent via the Conversions API; which is a server-to-server process meaning data is sent from your CRM (and other systems) and not just from the web browser pixel. Meta is able to relate reported events back to specific leads (using the Facebook lead ID) and then you define a ‘Conversion Leads’ objective. Meta campaigns can then be optimised for these later lead stages. See <Cite href={sources[0].href}>Meta Business Help Centre, Set up your CRM for qualified leads</Cite>.</p>
        <p>For Google, offline conversion import and enhanced conversions for leads are used. Again, your CRM data is uploaded and Google relates this back to the initial ad click. Unlike with form fills, Smart Bidding can then analyse genuine qualification information.</p>
        <p>One area which often causes confusion relates to the attribution period. Meta will only attribute off-line events if they occur within 7 days of an ad click. However, B2B sales often take much longer to complete. Therefore, to overcome this, people tend to report early lead stages (for example qualified lead and opportunity) rather than having to wait for sales to be closed. If you would like help to identify the correct lead stages for your business, then our <Link href="/services/crm-tracking-nurture" className={articleLink}>CRM tracking and nurturing services</Link> can help with this.</p>
      </BlogSection>

      <BlogSection id={contents[3].id} title={"What to report and why value is important"}>
        <p>Relate your CRM lead stages to a simplified list of events. Commonly used events include: marketing qualified lead, sales qualified lead/demo booked, opportunity and closed won. Each subsequent event demonstrates an increased level of human verification.</p>
        <p>Alongside reporting an event (for example when a lead is qualified or closed), also report the value of the sale. The platform can recognise that a sale of 15 lakhs is of greater significance than one for just 50k and so will seek to favour those buying high value goods. In this way, you are directing optimisation towards sales value, not just volume.</p>
        <p>Whilst it is not essential to report all four lead stages, simply uploading accurate information for one stage (again relating to a well defined lead stage) is superior to form fill based optimisation. Begin by reporting on the most consistently updated lead stage within your team.</p>
      </BlogSection>

      <BlogSection id={contents[4].id} title={"What needs to be in place for this to function"}>
        <p>CRM based optimisation is predominantly an operations, not a technology, issue. Firstly you must have clearly defined CRM lead stages and ensure that your team progresses leads through these. Second, there should be a documented definition of what constitutes a qualified lead. Finally, there must be suitable technology in place to relate leads back to ad clicks.</p>
        <p>Whilst there are many areas where teams struggle, most commonly it is the lack of a unified view of what ‘qualified’ means. Without this, the algorithm receives poor quality information. Ensure that your CRM lead stages are updated within the attribution period. Further to this, if your CRM hygiene is not yet good, then initially concentrate on <Link href="/resources/blog/crm-tracking-setup-for-service-businesses" className={articleLink}>setting up CRM tracking</Link> prior to working on your ad platform.</p>
      </BlogSection>

      <BlogSection id={contents[5].id} title={"Why sales based optimisation is good for data"}>
        <p>Good quality, accurate data must exist within your CRM for loop closure to take place. As previously mentioned, a well run CRM also justifies its costs, with <Cite href={sources[2].href}>Nucleus Research reporting that it generated an average of $3.10 for every $1 spent in 2023</Cite>, based on case studies from CRM implementations worldwide.</p>
        <p>From an optimisation perspective, improved data results in improved targeting. According to Google, advertisers generally experience an <Cite href={sources[1].href}>average 6% uplift in conversions when moving to data driven attribution</Cite>. Again, this is due to the algorithm receiving a more accurate insight into what has influenced conversions.</p>
        <p>Within a <Cite href={sources[3].href}>B2B sector study undertaken by Growth Room</Cite>, those who integrated their CRM and opted to optimise for sales qualified conversions (rather than leads) showed an increase in qualification rates. One account even saw qualification rates rise by 109% and cost per qualified lead fall by 47%. Although findings differed from account-to-account, the trend remained the same – sales based optimisation out-performed form fill based optimisation.</p>
      </BlogSection>

      <BlogSection id={contents[6].id} title={"How to see if your agency currently undertakes sales based optimisation"}>
        <p>Ask yourself: 1) What event are my Meta ads currently optimising for? If this is a form fill or lead then loop closure is occurring. 2) Is my CRM integrated with Meta (via the Conversions API) and what lead stages are being reported? 3) What is my cost per qualified lead (not merely cost per lead)?</p>
        <p>A strong agency will be able to confidently answer these questions and furthermore display qualified leads within reporting. If you are assessing potential partners, then in addition to the above, refer to our guidance on <Link href="/resources/blog/how-to-choose-b2b-meta-ads-agency-india" className={articleLink}>how to select a suitable B2B Meta ads agency in India</Link>. To assess partners on their sales based optimisation, please see our blog post on <Link href="/resources/blog/how-to-measure-marketing-agency-performance" className={articleLink}>how to assess marketing agency performance</Link>.</p>
        <p>If you wish, we can also provide a <Link href="/free-audit" className={articleLink}>free audit</Link> to confirm whether or not your account is undertaking sales based optimisation.</p>
      </BlogSection>

      <BlogSection id={contents[7].id} title={"Frequently asked questions about CRM based meta ads optimisation"}>
        <FAQ faqs={faqs} />
      </BlogSection>

      <BlogSection id={contents[8].id} title={"References"}>
        <SourceList sources={sources} />
      </BlogSection>
    </BlogArticle>
  );
}
