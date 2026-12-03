import type { Metadata } from "next";
import Link from "next/link";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { Cite, SourceList } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/how-to-evaluate-marketing-agency-case-studies";
const title = "Evaluate your marketing agencies’ case studies and results";
const description = "A number of areas must be considered when reviewing case studies. Consider what changed and what was then realised as a result. Also establish how representative the client is of your own business. Even large numbers require interpretation.";
const published = "2026-06-28";
const updated = "2026-12-03";

export const metadata: Metadata = pageMetadata({ title, description, path });

const contents = [
  { id: "why-case-studies-deserve-real-scrutiny", label: "Why case studies must be reviewed" },
  { id: "vanity-metrics-versus-outcome-metrics-inside-a-case-study", label: "Vanity vs. realisable metrics" },
  { id: "why-3x-roas-or-500-leads-means-nothing-without-context", label: "Why ‘3x ROAS’ and ‘500 leads’ are meaningless" },
  { id: "the-five-questions-that-make-a-case-study-prove-itself", label: "5 key questions to validate a case study" },
  { id: "relevance-does-this-result-even-apply-to-you", label: "Is it relevant to me?" },
  { id: "the-red-flags-that-tell-you-a-case-study-is-hiding-something", label: "Discrepancies that suggest a case study is not as it seems" },
  { id: "what-the-data-says-about-proof-and-outcomes", label: "Data and validation" },
  { id: "a-quick-checklist-you-can-use-on-any-portfolio", label: "Fast-reference guide for reviewing a portfolio" },
  { id: "common-questions-about-evaluating-agency-case-studies", label: "Frequently asked questions around reviewing case studies" },
  { id: "sources", label: "References" },
];

const validationQuestions = {
  intro: "Five points should be analysed:",
  items: [
    "Pre-agency data",
    "Timescale",
    "Monthly ad expenditure",
    "Were the leads qualified or not?",
    "Can I speak to the client?",
  ],
  conclusion: "Honest agencies will confidently and unflinchingly address each of these. Ambiguous responses to any of them suggest that the case study is less valid than it appears.",
};

const warningSigns = [
  "Complete absence of data or data which only extends to click-throughs and cost per lead.",
  "No pre-agency data – preventing assessment of change.",
  "An abnormally short or selectively chosen timescale.",
  "No client name and point of contact.",
  "Data which is exclusively platform-related and has no connection to pipeline or revenue. Each of these is a point for concern. Together, they indicate that a case study is largely ornamental.",
];

const listClassName = "list-disc space-y-2 pl-6 marker:text-[#164E50]";

const faqs = [
  {
    question: "How do I tell if my marketing agency’s case studies are valid?",
    answer: "Valid case studies will reference or describe a client in detail. They will also present pre and post data and show results which can be financially related. The best indicator of validity though is whether an agency is prepared to introduce you to the relevant client for a brief meeting. Where data is impressive but no pre/post data, timescale or point of contact exists, then the case study should be treated as ornamental rather than valid.",
  },
  {
    question: "What should I ask about a case study?",
    answer: [validationQuestions.intro, ...validationQuestions.items, validationQuestions.conclusion].join(" "),
    content: (
      <>
        <p>{validationQuestions.intro}</p>
        <ul className={listClassName}>
          {validationQuestions.items.map(item => <li key={item}>{item}</li>)}
        </ul>
        <p>{validationQuestions.conclusion}</p>
      </>
    ),
  },
  {
    question: "Why is 3x ROAS and 500 leads meaningless?",
    answer: "As previously explained, data must be interpreted. Alone, it is ornamental. Even with 3x ROAS, an agency may still operate at a loss on low-margin products when delivery expenditure is factored in. Furthermore, without knowledge of the expenditure, timescale and tracking methodology, a ROAS figure is inconclusive. 500 leads is similarly unhelpful if these are not qualified. Without pre-agency data, expenditure information and knowledge of whether leads were converted to customers, these data points are insufficient for you to determine whether an agency will be suitable for you.",
  },
  {
    question: "What are the biggest red flags in case studies?",
    answer: warningSigns.join(" "),
    content: (
      <ul className={listClassName}>
        {warningSigns.map(item => <li key={item}>{item}</li>)}
      </ul>
    ),
  },
  {
    question: "How do I assess the relevance of a case study to my business?",
    answer: "Compare the case study against your own business on 3 levels. Firstly, is the client in a comparable industry or selling to a similar target market? Next, does it relate to a similar contract value and price-point? Finally, is the sales cycle duration comparable? Exceptional data for a low value e-commerce product will tell you little about an agency’s ability to create qualified pipeline for a lengthy B2B sales cycle.",
  },
  {
    question: "Which data points are most important?",
    answer: "Those with financial relevance including unqualified to qualified lead conversion, cost per qualified lead, pipeline generation and revenue or return on spend. These are harder to present than vanity metrics and for this reason are especially valuable. An agency which emphasises such data is confirming that it analyses the full sales process, not just the early stages.",
  },
];

const sources = [
  { label: "Gartner – The B2B Buying Journey (global)", href: "https://www.gartner.com/en/sales/insights/b2b-buying-journey" },
  { label: "Improvado – Vanity Metrics: Definition, Examples and What to Track Instead (US/global)", href: "https://improvado.io/blog/what-is-a-vanity-metric" },
  { label: "Trade Press Services – Vanity Metrics Are Killing Marketing ROI: What to Measure Instead (US/global)", href: "https://www.tradepressservices.com/vanity-metrics-are-killing-marketing-roi-what-to-measure-instead/" },
  { label: "Sopro – B2B Buyer Statistics and Insights (US/global)", href: "https://sopro.io/resources/blog/b2b-buyer-statistics-and-insights/" },
];

const relatedArticles = [
  {
    href: "/resources/blog/how-to-choose-b2b-meta-ads-agency-india",
    title: "How to select a B2B Meta Ads Agency in India",
    description: "Here are 6 key queries to ask when selecting a B2B Meta Ads Agency together with ideal responses and information on fees charged by agencies.",
  },
  {
    href: "/resources/blog/b2b-meta-ads-agency-cost-india",
    title: "Meta Ads Agency Fees",
    description: "Generally, an agency quotation will contain both high-level and detailed financial information. Explore different fee structures and provide an illustrative example. There is also a must-have contents list for quotes.",
  },
  {
    href: "/resources/blog/meta-ads-agency-red-flags",
    title: "Meta Ads Agency Red Flags – 6 Reasons to Avoid an Agency",
    description: "These are 6 key red flags to look out for with Meta ads agencies. They include: agencies which only provide cost per lead data; those which attempt to control ad accounts; those which promise leads; those which do not integrate with a client’s CRM; and those who impose binding contracts.",
  },
];

const articleLink = "font-medium text-[#164E50] underline decoration-[#CDEECD] underline-offset-4 transition hover:text-[#103D3F]";

export default function HowToEvaluateMarketingAgencyCaseStudiesArticle() {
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
      category={"Agency Selection"}
      labels={{
        categoryEyebrow: null,
        byline: null,
        journalLabel: "Journal",
        quickAnswer: null,
        exploreGuide: "Read this now",
        contents: "On this page",
        contentsNumberSuffix: ".",
        relatedHeading: "Continue Reading",
        ctaEyebrow: "Speak to Done For You",
        previousArticleLabel: "Previous Article",
        previousArticleTitle: "CRM Based Meta Ads Optimisation – Why agencies should concentrate on sales, not leads",
        nextArticleHeaderLabel: "Continued…",
        nextArticleLabel: "Next Article",
        nextArticleTitle: "What Media Buying Expertise Looks Like in an Agency",
      }}
      ctaTitle={"Simplify analysis of marketing results"}
      ctaText={"Email us the agency portfolios that you are reviewing and we will clearly explain which data points are valid and which are ornamental. We can also advise on further questions to ask prior to signing an agreement with an agency."}
      ctaLabel={"Book Call"}
    >
      <BlogSection id={contents[0].id} title={contents[0].label}>
        <p>For B2B clients, the experiences of other people are much more influential than an agency’s self-promotion. <Cite href={sources[3].href}>Sopro research</Cite> indicates that almost 7 in 10 B2B marketers regard case studies as the most effective type of content. Furthermore, over 3/4 of B2B clients review online client comments before making a purchase. Thus, although not merely ornamental, case studies frequently play a pivotal role in influencing a client’s choice.</p>
        <p>Unfortunately, they are often over-optimised. Although a case study will illustrate for you what an agency wants you to believe is a success, it generally does not disclose what the situation was beforehand, nor how much was spent, what the sales process was and how results were validated. This is where the real picture lies.</p>
        <p>Whilst not wholly valueless, good case studies thus need to be analysed. Below is my review guide which I would employ in this process.</p>
      </BlogSection>

      <BlogSection id={contents[1].id} title={contents[1].label}>
        <p>Initially, assess which category of data has been used within the case study. Vanity metrics are those that may seem impressive but hold no decision-making relevance. They are easy to manipulate and whilst on the surface of a case study they can appear impressive, they do not really give business insight or feed into strategy (<Cite href={sources[1].href}>Improvado</Cite>). Typically, these include metrics such as impressions, reach and click-throughs. Unqualified lead volume also commonly falls into this category for a revenue driven founder.</p>
        <p>Realisable metrics by contrast are directly financial in nature and are more difficult to fabricate. These include unqualified to qualified lead conversion, cost per qualified lead, pipeline generation, revenue and spend-validated return on spend. A case study which emphasises these demonstrates that an agency takes a lead right through to a sale, not merely to a form submission.</p>
        <p>Any given number can be assessed for its value using a simple principle. Would your decisions alter if this number was double? Doubling the number of impressions has no effect, but doubling qualified pipeline would. <Cite href={sources[1].href}>Improvado</Cite> recommends assessing whether you can make a decision using the metric and whether it can be directly linked to a business goal e.g. revenue or client retention, without needing to infer too many steps. Compare the <Link href="/resources/blog/qualified-leads-vs-cost-per-lead-b2b" className={articleLink}>value of unqualified and qualified leads</Link> to further understand this area.</p>
      </BlogSection>

      <BlogSection id={contents[2].id} title={contents[2].label}>
        <p>Although 3x ROAS initially appears to represent good news, you must explore margins. Even with 3x ROAS, an agency may still be operating at a loss on a low-margin product, after factoring in delivery costs. Moreover, the reliability of a ROAS figure depends on the quality of the tracking in place, of which a case study almost never provides information.</p>
        <p>500 leads is even less helpful. Unless these are qualified, all this data highlights is that an agency is skilled at obtaining form submissions. Should none of the 500 leads have progressed to sales discussions, then this data is effectively disguised expenditure. Within the lengthy B2B sales cycle, this can remain undetected for many months as the pipeline remains empty.</p>
        <p>To analyse data, you should always mentally add to any given number: the original situation, timescale, expenditure and lead qualification status. Without these, you are unable to analyse results and must rely on assertion.</p>
      </BlogSection>

      <BlogSection id={contents[3].id} title={contents[3].label}>
        <p>There is no requirement for you to be a marketing expert to analyse a case study. Five key areas should be explored and the ease with which an agency can address them assessed. Firstly, what was the pre-agency situation? An increase in leads from 10 to 30 is a very different story to one of 300 to 320. Good case studies will clarify which is the situation.</p>
        <p>Secondly, over what timescale did this occur? Ideally, this will be a clear 12-month period – representing authentic data. However, if data has been selectively taken from one particularly good month, then this is akin to a highlight reel. Thirdly, what was the monthly ad spend? This will allow you to assess whether this relates to your own budget.</p>
        <p>Fourthly, were the leads qualified and accepted by the client’s sales function or were they simply raw lead volumes shown by a platform? Finally, and crucially, can you speak to the client? Following a highly professional presentation, a confident agency will proactively offer to set up a brief introductory meeting. Should this not then occur, you will have your answer.</p>
      </BlogSection>

      <BlogSection id={contents[4].id} title={contents[4].label}>
        <p>Even if a case study is fully transparent, it may still lack relevance to you. Assessing relevancy requires consideration of three areas. Initially, does the client’s target market mirror yours? Or is this for a low consideration, consumer-facing product which bears no relation to your sales process?</p>
        <p>Next, consider contract value. Remarkable data for a 5 thousand rupee product will tell you little regarding an agency’s ability to produce qualified pipeline for a 15 lakh contract. Again, buying behaviours, client concerns and sales support will differ significantly. Finally, evaluate sales cycle duration. As mentioned, the sales process for an instant purchase differs greatly to that for a 6 month B2B evaluation. An agency with predominantly short sales cycle successes may have never managed an account of the type you run.</p>
        <p>Whilst case studies from a related industry will often provide more relevant evidence, greater headline numbers from an unrelated sector are not necessarily better. Please see our blog on <Link href="/resources/blog/does-your-b2b-ads-agency-need-industry-experience" className={articleLink}>whether a B2B advertising agency should have industry expertise</Link> for further information. Assess the relevance of a case study, not simply its headline data.</p>
      </BlogSection>

      <BlogSection id={contents[5].id} title={contents[5].label}>
        <p>There are several common red flags which suggest that, despite a case study appearing robust, the evidence may in fact be lacking. Total absence of data is one. This is often accompanied by subjective language such as ‘huge growth’ and/or ‘phenomenal results’. Another red flag is data which does not extend beyond click-throughs and cost per lead – again failing to demonstrate results.</p>
        <p>Further concerns include a lack of initial situation data, preventing you from establishing what had altered. An unusually brief or selectively extracted timescale is typically indicative of less favourable data in other periods. Additionally, the absence of a client name and point of contact negates the one means by which you could validate a case study.</p>
        <p>Of the greatest concern is data which is wholly platform orientated and has no connection to the client’s CRM or sales data. Such data demonstrates that an agency has optimised for what a platform measures, not for what a business actually earns. These are also pertinent to the <Link href="/resources/blog/meta-ads-agency-red-flags" className={articleLink}>red flags around Meta advertising agencies</Link>. Individually, these are points for concern. However, in combination, they signify that a case study is largely ornamental.</p>
      </BlogSection>

      <BlogSection id={contents[6].id} title={contents[6].label}>
        <p>The misleading nature of vanity data is intrinsically connected to the B2B buying process. <Cite href={sources[0].href}>Research by Gartner</Cite> shows that clients only meet with prospective suppliers for around 17% of their total buying journey. Of this, just 5-6% is spent with any one sales person when researching more than one supplier. Predominantly, buying decisions are made behind the scenes. Consequently, case studies which centre upon top of funnel data provide practically no insight into whether genuine clients have indeed proceeded towards a sale.</p>
        <p>Financially-linked data is more robust. <Cite href={sources[2].href}>Trade Press Services</Cite> claims that vanity metrics such as impressions, likes and lead volume are rarely conducive to analysing how well marketing affects pipeline generation, revenue and customer acquisition. They recommend that these should instead be supplanted by conversion rates, cost per acquisition, return on ad spend and lead to opportunity conversion. Exactly these data points will be highlighted in good case studies. Poorer case studies will tend to avoid them. Although the statistics referenced here relate to the US and global markets, the principles are also relevant in India.</p>
        <p>See how we contextualise our data on our <Link href="/results" className={articleLink}>results page</Link>.</p>
      </BlogSection>

      <BlogSection id={contents[7].id} title={contents[7].label}>
        <p>Ahead of your next agency meeting, analyse each case study against the following 6 points. Does it include valid pre-and-post data? Is there a defined timescale and associated expenditure? Does it display qualified leads or pipeline, as opposed to click-throughs and cost per lead?</p>
        <p>Then, assess:</p>
        <ul className={listClassName}>
          <li>Whether the client is similar to you in terms of industry, target market and sales cycle;</li>
          <li>Whether there is a named client and point of contact; and</li>
          <li>Whether at least one data point relates to revenue, and not just to a platform dashboard. Should a case study score poorly against 3 or more of these, then it is conveying a less substantial message than its headline suggests. To further understand how to analyse an agency’s performance having engaged them, please see <Link href="/resources/blog/how-to-measure-marketing-agency-performance" className={articleLink}>our blog on this subject</Link>.</li>
        </ul>
        <p>Should you prefer, we can also undertake this analysis for you. Simply email us the case studies that you are analysing and we will identify which data is valid and which is ornamental.</p>
      </BlogSection>

      <BlogSection id={contents[8].id} title={contents[8].label}>
        <FAQ faqs={faqs} />
      </BlogSection>

      <BlogSection id={contents[9].id} title={contents[9].label}>
        <SourceList sources={sources} />
      </BlogSection>
    </BlogArticle>
  );
}
