import type { Metadata } from "next";
import Link from "next/link";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { Cite, SourceList } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/meta-ads-agency-red-flags";
const title = "Metas Ads – 6 warning signs";
const description = "Warning signs include a sole focus on cost per lead (CPL), the desire to take control of your Meta ad account or Business Manager, the absence of CRM integration, a specified lead generation figure and untested third party creatives. Demand clarity on roles, information and proof.";
const published = "2026-06-27";
const updated = "2026-12-03";

export const metadata: Metadata = pageMetadata({ title, description, path });

const contents = [
  { id: "red-flag-1-reporting-stops-at-cost-per-lead-and-reach", label: "Warning sign 1 – focusing solely on CPL and reach" },
  { id: "red-flag-2-the-agency-wants-to-own-your-ad-account-or-business-manager", label: "Warning sign 2 – desire to gain control of your ad account or Business Manager" },
  { id: "red-flag-3-no-feedback-loop-from-your-crm", label: "Warning sign 3 – lack of CRM integration" },
  { id: "red-flag-4-a-guaranteed-number-of-leads", label: "Warning sign 4 – a specific lead generation figure is set" },
  { id: "red-flag-5-outsourced-untested-creative", label: "Warning sign 5 – untested third party creatives" },
  { id: "red-flag-6-long-lock-in-contracts-and-no-transparency", label: "Warning sign 6 – extended contract period and a lack of visibility" },
  { id: "what-the-data-says-about-cheap-leads", label: "Evidence on low cost leads" },
  { id: "what-founders-ask-before-they-sign", label: "Founder queries to ask an agency" },
  { id: "sources", label: "References" },
];

const faqs = [
  {
    question: "What are the key warning signs to look for in a Meta ads agency?",
    answer: "Primarily for B2B founders, the most damaging warning signs are those relating to single CPL/reach reporting; the desire for an agency to control your ad account or Business Manager; a lack of CRM integration; a lead generation figure; untested third party creatives and extended contracts. Each obscures the true value for money aspect – quality pipeline creation.",
  },
  {
    question: "Should my ad account be controlled by an agency?",
    answer: "No. You should continue to control your Business Manager and ad account. The agency can then be granted ‘partner’ status with appropriate access levels. Again, this is the method endorsed by Meta for allowing partners to effectively manage your assets without gaining control over them. Should an agency wish to control your ad account then it will also be able to take away your pixels, audiences and advertising history.",
  },
  {
    question: "Can a Meta ads agency guarantee lead generation?",
    answer: "No honestly. As previously explained, lead generation is influenced by your proposition, budget, market and conversion process. Again, most of these are areas outside of an agency’s control. To achieve a specified lead generation figure, an agency is likely to specifically target low cost (and frequently, low intent) leads. Once more, this is precisely how non-converting lead volumes are created. Seek out agencies that are transparent about their processes and quality lead generation goals.",
  },
  {
    question: "Why is CPL not a good measure for B2Bs?",
    answer: "Whilst a reduction in CPL is seen positively, if the leads are not of high quality then cost is not in fact being reduced. It is however being relocated to a more complex area for analysis. Given that B2B sales processes are typically lengthy, a low cost lead which never progresses to a sale can in reality prove more costly than a higher cost lead which does make a sale. Cost per quality lead is therefore the key performance measurement and should be analysed against your CRM data.",
  },
  {
    question: "What should be included in a Meta ads agency contract?",
    answer: "A formal definition of a quality lead. A sensible contract exit period. Confirmation of your continued control of your ad account and pixels. And finally, access to underlying ad account data and reporting. Avoid contracts which obscure asset ownership or contain severe exit conditions. The exit provision demonstrates how confident an agency is in its own performance.",
  },
];

const sources = [
  { label: "Add partners to your business portfolio – Meta Business Help Centre", href: "https://www.facebook.com/business/help/708679622611131" },
  { label: "B2B Cost Per Lead Benchmarks – Belkins [US/global]", href: "https://belkins.io/blog/b2b-cost-per-lead" },
];

const relatedArticles = [
  {
    href: "/resources/blog/freelancer-vs-marketing-agency-india",
    title: "Freelancer versus Marketing Agency in India – Which should manage your ads?",
    description: "Consider the scope, skills, overall cost, accountability and asset control aspects of both a freelancer and a marketing agency. Plus, access our easy to use recruitment guide for paid advertising.",
  },
  {
    href: "/resources/blog/how-to-choose-b2b-meta-ads-agency-india",
    title: "How to Select a B2B Meta Ads Agency in India",
    description: "If you are seeking to appoint a B2B Meta ads agency in India then below are six key questions to ask along with ideal responses. Also, we explore the fees charged by agencies.",
  },
  {
    href: "/resources/blog/b2b-meta-ads-agency-cost-india",
    title: "Meta Ads Agency Cost",
    description: "Provide an overview of what should be included within a quote and then give a detailed rupee cost indication. Contrast differing fee structures and include an example. Also, highlight an essential quote content list.",
  },
];

const articleLink = "font-medium text-[#164E50] underline decoration-[#CDEECD] underline-offset-4 transition hover:text-[#103D3F]";

export default function MetaAdsAgencyRedFlagsArticle() {
  return (
    <BlogArticle
      path={path}
      title={title}
      description={description}
      showDescription={false}
      published={published}
      updated={updated}
      summary={description}
      contents={contents}
      faqs={faqs}
      relatedArticles={relatedArticles}
      category={"Selecting an agency"}
      labels={{
        byline: null,
        journalLabel: "Journal",
        categoryEyebrow: "Selecting an agency | Journal",
        quickAnswer: null,
        exploreGuide: "Read on",
        contents: "Below are the sections covered:",
        relatedHeading: "Continue reading",
        ctaEyebrow: "Speak to Done For You",
        previousArticleLabel: "Previous article",
        previousArticleTitle: "How to Assess Marketing Agency Performance",
        nextArticleLabel: "Next article",
        nextArticleTitle: "Does Your B2B Ads Agency Have Industry Knowledge?",
      }}
      ctaTitle={"Obtain a second opinion on your acquisition set up"}
      ctaText={"Book a call to receive a relaxed review of your Meta ads account and reporting. We will demonstrate who controls your assets, whether your cost per quality lead is being analysed and highlight any areas for improvement."}
      ctaLabel={"Book a Call"}
    >
      <BlogSection id={contents[0].id} title={contents[0].label}>
        <p>This is when each month’s report highlights the number of leads, along with reach and CPL. The agency is pleased by decreasing CPL. However, there is no indication of how many of these leads went on to have sales discussions and still fewer move on to sales.</p>
        <p><strong>What’s wrong:</strong> Although a fall in CPL appears positive, if the leads are not quality then cost is not in fact being reduced. Instead, it is being shifted to somewhere even more difficult to analyse. Across sectors, <Cite href={sources[1].href}>B2B CPL varies between 420 and 3,080 dollars according to Belkins</Cite>. Poor quality leads are therefore not actually cheaper, merely more difficult to analyse. In the lengthy sales process typical for B2B, this can go undetected for some time.</p>
        <p><strong>What a good agency does:</strong> Reports are generated on cost per quality lead and pipeline development. We analyse the <Link href="/resources/blog/qualified-leads-vs-cost-per-lead-b2b" className={articleLink}>distinction between quality leads and CPL</Link> and <Link href="/resources/blog/how-to-measure-marketing-agency-performance" className={articleLink}>how best to assess an agency’s performance</Link>.</p>
      </BlogSection>

      <BlogSection id={contents[1].id} title={contents[1].label}>
        <p>Here, the agency may either set up your ad account and Business Manager for you, or seek to move control of an already existing account onto itself for greater ease of management. Although this may seem convenient, it is in fact the most costly of the warning signs.</p>
        <p><strong>What’s wrong:</strong> An agency with control of your ad account can also take away your pixels, audiences and advertising history. Equally your Facebook Page can also be removed. At this point you may even become locked out of your account and the process of regaining access is both slow and unpleasant.</p>
        <p><strong>What a good agency does:</strong> You retain control of your Business Manager and ad account. The agency is then added as a ‘partner’ with just the right level of access. This is the approach that <Cite href={sources[0].href}>Meta itself recommends within its Business Help Centre</Cite>. Partners can thus be granted the ability to manage your assets but without gaining control over them. Billing remains on your card and on termination of the partnership you can immediately remove the agency’s access. If an agency is reluctant to adopt this approach, ask them to explain their reasoning.</p>
      </BlogSection>

      <BlogSection id={contents[2].id} title={contents[2].label}>
        <p>Only Meta account related data is analysed for optimisation. There is no discussion with your sales team to ascertain which leads were of poor quality, which arranged a sales call and which made a sale. Consequently, the ad campaign and CRM are effectively separate entities.</p>
        <p><strong>What’s wrong:</strong> Without integration, Meta continues to optimise for the lowest cost leads irrespective of whether these leads result in sales. Consequently, after six months for instance, your pipeline may be filled with people who had never had any interest in purchasing. Furthermore, the media spend which attracted them has also been lost.</p>
        <p><strong>What a good agency does:</strong> It feeds back information relating to lead and sales performance into the ad campaign. Therefore the algorithm can effectively learn from quality leads. This is what <Link href="/services/crm-tracking-nurture" className={articleLink}>CRM integration and nurturing</Link> are all about. Lack of this is in fact the biggest oversight in the majority of B2B accounts.</p>
      </BlogSection>

      <BlogSection id={contents[3].id} title={contents[3].label}>
        <p>Often accompanied by a no-quibble money back policy that is in fine print and which you will never satisfy, this can provide great reassurance.</p>
        <p><strong>What’s wrong:</strong> Honestly, an agency cannot specify a precise lead generation figure until it understands your proposition, budget, market and conversion process. Again, most of these fall outside of an agency’s control. To meet a set figure, an agency is likely to actively seek out low cost, and therefore often low intent leads. Once again, this is exactly how non-converting lead volumes are created.</p>
        <p><strong>What a good agency does:</strong> It is transparent about its processes and sets quality lead generation goals, based on genuine referencing points. Rather than offering a firm figure, an agency will discuss likely parameters and what it requires from you.</p>
      </BlogSection>

      <BlogSection id={contents[4].id} title={contents[4].label}>
        <p>Generally, an inexpensive third party is discreetly engaged to generate content. The output is then a limited selection of static creatives which can run for a prolonged period. When questioned about which creatives are effective, the response is often a nonchalant shrug.</p>
        <p><strong>What’s wrong:</strong> Within Meta, creatives are your biggest controllable influence. However, by using untested third party creatives, you are utilising media spend to determine factors which should in fact have been deliberately analysed. Equally, the agency will not really know which element of a creative successfully engages for quality leads.</p>
        <p><strong>What a good agency does:</strong> An agency views creative production as part of an internal testing function. It then regularly introduces new creative approaches and will precisely identify which are responsible for pipeline creation. Request to see the testing log for an active account. Truthful agencies will be more than happy to do so.</p>
      </BlogSection>

      <BlogSection id={contents[5].id} title={contents[5].label}>
        <p>This involves a twelve month contract with an onerous exit provision. There may also be no formal definition of a quality lead. Reporting is typically provided in a slick PDF format which cannot easily be linked back to underlying Meta account data. Attempts to gain direct access to the account can also prove problematic.</p>
        <p><strong>What’s wrong:</strong> An extended contract period removes motivation for an agency to perform well in the following month. Further, without a defined quality lead parameter, you will never be able to assess if value is being achieved. If you are unable to access underlying account data then you will also be unable to confirm the validity of the reporting.</p>
        <p><strong>What a good agency does:</strong> It provides a sensible contract exit period. It will also clearly define what constitutes a quality lead. Finally, it will grant you access to your account and dashboards. Prior to assessing quotes, it is useful to first understand the <Link href="/resources/blog/b2b-meta-ads-agency-cost-india" className={articleLink}>costs involved in engaging a B2B Meta ads agency in India</Link> so that you can analyse contractual provisions with clear sight.</p>
      </BlogSection>

      <BlogSection id={contents[6].id} title={contents[6].label}>
        <p>Whilst all the warning signs above relate in some manner to low cost leads, they all also centre around the issue of low quality pipeline. As indicated, <Cite href={sources[1].href}>B2B CPL varies between 420 and 3,080 dollars</Cite>. Crucially, if leads are of poor quality then, despite a reduction in CPL, cost is not in fact being reduced. Instead, it is being shifted to a less easily analysable area. This is essentially what a single CPL report is designed to obscure. Although the referenced CPL data is global, costs in India will differ. Nevertheless, the principle remains valid across all regions.</p>
        <p>Although each warning sign relates to low cost leads in a slightly different manner, the general solution is similar. Ensure that you maintain control over your ad account. Obtain a formal definition of quality leads and ensure reporting traces leads all the way through to sales, via your CRM.</p>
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
