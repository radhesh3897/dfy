import type { Metadata } from "next";
import Link from "next/link";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { BlogComparisonTable } from "@/components/BlogComparisonTable";
import { Cite, SourceList } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/broad-vs-interest-targeting-meta-ads";
const title = "Broad and interest targeting – which to choose and test";
const description =
  "Consider buyer fit, creative, CRM and cost per qualified lead to inform your decision on which Meta audience type to test. Understand when interest, and/or broad targeting is suitable to test.";
const published = "2026-10-19";
const updated = "2026-11-30";
export const metadata: Metadata = pageMetadata({ title, description, path });

const contents = [
  { id: "definitions", label: "Understanding broad and interest targeting" },
  { id: "interest-use", label: "When should interest inputs be tested?" },
  { id: "broad-readiness", label: "Can a new account test broad targeting?" },
  { id: "experiment", label: "How to test interest and broad targeting" },
  { id: "worked-comparison", label: "Which metrics show if broad targeting is effective?" },
  { id: "expand", label: "When to move from interest to broad targeting" },
  { id: "poor-quality", label: "What to investigate if broad targeting is leading to low quality leads?" },
  { id: "faqs", label: "Common questions" },
  { id: "sources", label: "References and further reading" },
];

const faqs = [
  {
    question: "Must I always begin Meta Ads campaign targeting with interests?",
    answer:
      "No. Interests are for developing and testing a buyer hypothesis. Furthermore, if an offer, location, conversion and tracking setup is appropriate, then broad targeting may also require testing.",
  },
  {
    question: "Does broad targeting show my ads to everybody?",
    answer:
      "Broad targeting excludes (where available) interests. However, it still respects required audience and eligibility criteria. Location and category filters continue to apply.",
  },
  {
    question: "When should I transition from interest to broad targeting?",
    answer:
      "Provided that qualification, tracking and follow-up are all accurate, and that you can economically test broad targeting, run a controlled test. Decisions should be informed by qualification results, customer economics and resources. There is no set number of leads or days which must be achieved before making such a transition.",
  },
  {
    question: "Does a lower CPL indicate that broad targeting is more economically viable?",
    answer:
      "No. Although Meta interests and Google Search broad match both relate to targeting, they function differently. Meta interests are used to inform targeting. Google Search broad match identifies which search terms can activate an ad. Again, distinct considerations apply to both the underlying platform and test structure.",
  },
];

const sources = [
  { label: "Meta Blueprint: Planning for your campaign audience", href: "https://www.facebookblueprint.com/student/path/253166-advantage-plus-audiences" },
  { label: "Meta Blueprint: Improve lead quality with Conversions API for CRM", href: "https://www.facebookblueprint.com/student/activity/603002-improve-lead-quality-with-meta-conversions-api-for-crm" },
];

const articleLink = "font-medium text-[#164E50] underline decoration-[#CDEECD] underline-offset-4 transition hover:text-[#103D3F]";
const articleList = "list-disc space-y-3 pl-6 marker:text-[#164E50]";

export default function ArticlePage() {
  return (
    <BlogArticle
      path={path}
      title={title}
      description={description}
      category="Meta Ads"
      published={published}
      updated={updated}
      summary={"Test interest inputs where these can generate a valid buyer hypothesis. Once you can deliver the right offer, and have defined location and conversion tracking, then test broad targeting. While there is no need to strictly follow an interest then broad testing approach, build out from qualified leads and customer economics. Regularly review and ensure there is sufficient data to inform decisions."}
      contents={contents}
      faqs={faqs}
      labels={{
        quickAnswer: "Quick answer",
        contents: "Contents",
        contentsNumberSuffix: ".",
        exploreGuide: null,
        byline: {
          author: "Radhesh Agrawal",
          role: "Founder, Done For You",
          publishedLabel: "Published on",
          publishedDate: "19th October 2026",
        },
      }}
      ctaTitle="Check whether your audience test is finding suitable buyers"
      ctaText="Bring your current audience settings, creative, spend and CRM qualification results. DFY can review the test design and identify whether targeting, the offer, the form or follow-up needs attention."
    >
      <BlogSection id={contents[0].id} title={contents[0].label}>
        <ul className={articleList}>
          <li>Broad targeting excludes (where available) interest inputs.</li>
          <li>Maintain required audience criteria such as location and eligibility.</li>
          <li>Where relevant, add any relevant category filters. Note that ‘broad’ does not equate to universal audience delivery.</li>
        </ul>
        <ul className={articleList}>
          <li>Use available interest inputs to demonstrate a view of who may be interested in the offer.</li>
          <li>Interests are for targeting purposes only. They do not demonstrate a buyer’s need, finances or purchasing power.</li>
          <li>Assess and qualify leads.</li>
        </ul>
        <p><Cite href={sources[0].href}>Meta offers a course on setting up audiences</Cite>, plus specialist targeting, custom audiences and Advantage+ audience. Again, the features available will depend on both the campaign and the current Meta product. Note the actual settings used.</p>
        <BlogComparisonTable
          caption="Audience types"
          headers={["Type", "Hypothesis", "Does not establish"]}
          rows={[
            ["Broad (excluding interests)", "Using the offer, creative and desired business impact, the audience can be effectively targeted under required criteria", "All audience members are relevant buyers"],
            ["Relevant interests", "Available interests can demonstrate a likely buyer type", "Group is either exclusive or all members have buying intent."],
            ["Existing and/or analogous audience inputs", "Allowed first party and/or analogy data may be valuable", "The data, audience and/or campaign is eligible within all categories."],
          ]}
        />
        <p>Please note that the concept of Google Search broad match (relating to the search terms which can match a keyword) and organic content planning are also distinct. Neither should be seen as synonymous with moving from interest to broad targeting.</p>
      </BlogSection>

      <BlogSection id={contents[1].id} title={contents[1].label}>
        <ul className={articleList}>
          <li>Only test an interest if you can justify its relevance to your target buyer and it is currently available.</li>
          <li>For a business owner’s service, recognise that people with an interest in business may include students, staff and non-buyers.</li>
          <li>Ensure your qualification criteria relates to the true buyer.</li>
        </ul>
        <ul className={articleList}>
          <li>Explain why you believe this audience will engage.</li>
          <li>Also, identify the right lead type and factors which could invalidate the audience hypothesis.</li>
          <li>Ensure your audience remains easily understandable. Further interests do not inherently improve accuracy.</li>
        </ul>
        <h3>Investigate how the platform manages the interest</h3>
        <ul className={articleList}>
          <li>Look at the audience field and extension options currently available.</li>
          <li>Recognise that whilst an interest may be suggested, this should not be viewed as defining an exclusive audience.</li>
          <li>Note what can be extended before referring to test results as being purely interest based.</li>
        </ul>
        <p>Where manual testing is not possible for the given setup, honestly state how the test was conducted. This may involve testing two different sets of interests in automated delivery. This is not necessarily a strict interest audience versus open delivery test.</p>
      </BlogSection>

      <BlogSection id={contents[2].id} title={contents[2].label}>
        <p>Yes. If a campaign allows, a new account can carry out broad targeting testing. There is no helpful guideline that all businesses must first gain a certain quantity of interest targeted leads. However, it is crucial that an account can successfully define an offer and target an audience effectively. It should then analyse the resulting enquiries.</p>
        <ul className={articleList}>
          <li>Location is realistic and the offer demonstrates good buyer fit.</li>
          <li>The creative adequately explains the issue, service and subsequent action. Targeting is not used to convey all contextual information.</li>
          <li>Information gathering (form or page) is sufficient to enable and qualify leads.</li>
          <li>Staff can communicate with leads and qualification is consistently completed.</li>
          <li>Alongside an appropriate review time frame, the budget enables a valid test to be undertaken without exceeding what the business can spend.</li>
        </ul>
        <ul className={articleList}>
          <li>Before analysing test results for broad targeting, ensure that tracking is accurate. Simply selecting broad does not automatically correct issues with tracking.</li>
          <li>Also analyse existing accounts. Alterations to an offer or absence of sales data can affect test validity.</li>
          <li>Continually enhance tracking and conversion so that audience testing can be as effective as possible.</li>
        </ul>
        <p>Refer to our <Link href="/resources/blog/how-to-improve-lead-quality-meta-ads" className={articleLink}>guidance on increasing lead quality on Meta Ads</Link> for more on this.</p>
      </BlogSection>

      <BlogSection id={contents[3].id} title={contents[3].label}>
        <ul className={articleList}>
          <li>Pre-campaign, decide on what you wish to test. For example, does broad targeting provide an economically viable source of qualified leads for this offer?</li>
          <li>Where possible, run an appropriate controlled test.</li>
          <li>Whilst it may appear that running two identical ad groups represents a controlled test, it is vital to analyse both audience and delivery variations.</li>
        </ul>
        <BlogComparisonTable
          caption="Meta Ads audience testing template"
          headers={["Pre-campaign", "Consistently", "Why important"]}
          rows={[
            ["Offer, location and criteria", "Identical offer, location and eligibility", "Prevents misattribution of market effects as audience related"],
            ["Creative and conversion", "Identical creative, page and qualification criteria", "Prevents audience and messaging from both varying at once"],
            ["Campaign objective and conversion event", "Identical objective and conversion event definition", "A conversion event for form completion and one for qualified lead differ in what they seek to analyse"],
            ["Budget and delivery", "Detail spending, timing and any modifications", "Varied spending can influence test interpretation"],
            ["Lead period and review time frame", "Equal lead generation and review times", "Unreviewed, recent leads should not be categorised as poor-fit"],
            ["Result and decision criteria", "Includes CPQL, opportunity and/or customer outcomes and economic viability", "A low enquiry cost does not necessarily produce an overall favourable business result"],
          ]}
        />
        <ul className={articleList}>
          <li>Utilise appropriate test functionality within Meta Ads.</li>
          <li>Note how traffic is distributed and/or how audiences are randomly allocated.</li>
          <li>If different time frames are analysed, consider seasonal, auction and other variables which may explain results.</li>
        </ul>
        <ul className={articleList}>
          <li>Ensure that your review period aligns with anticipated lead and sales timings.</li>
          <li>Do not base decisions solely on early sales and avoid frequently altering settings during tests.</li>
          <li>Continue to recognise and display uncertainty if there is insufficient data to inform decisions.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[4].id} title="Which metrics show that broad targeting is effective?">
        <p>Analyse both cost and quality. Below is hypothetical data. As here, media spend, qualification criteria and review time are all the same. Please note that this is not drawn from a Meta research project, DFY client or performance prediction.</p>
        <BlogComparisonTable
          caption="Hypothetical test results – low cost does not always mean low quality qualified leads"
          headers={["Metric", "Interest targeting", "Broad targeting"]}
          rows={[
            ["Media spend", "₹30,000", "₹30,000"],
            ["Leads", "150", "250"],
            ["Qualified leads", "45", "40"],
            ["Qualification rate", "30%", "16%"],
            ["Media CPL", "₹200", "₹120"],
            ["Media CPQL", "₹666.67", "₹750"],
          ]}
        />
        <ul className={articleList}>
          <li>Whilst the broad test incurs a lower CPL (as it secures more leads for the same media spend), CPQL is still higher in this instance. Investigate lead quality and staff capacity prior to broadening your targeting.</li>
          <li>Note that this does not conclusively indicate that interest targeting will always be superior. Other accounts and/or offers may yield differing results.</li>
        </ul>
        <ul className={articleList}>
          <li>Assume that following the test, interest targeting then secures 5 new customers and broad targeting gains 8. Again over an appropriate review period.</li>
          <li>Cost per customer therefore equals (for interest targeting) 30,000 ÷ 5 = ₹6,000 and (for broad targeting) 30,000 ÷ 8 = ₹3,750.</li>
          <li>These further hypothetical results alter the analysis. In addition to assessing cost, also compare the value and margin generated per customer.</li>
          <li>Be wary of basing long-term conclusions on a small number of sales.</li>
        </ul>
        <ul className={articleList}>
          <li>Please note that the above costs do not cover management, creative, technology or sales expenditure.</li>
          <li>Where there are no qualified leads, analyse media spend and state there are zero qualified leads. Do not enter ‘0’ for CPQL.</li>
        </ul>
        <p>Separately analyse outstanding leads. Referring to the <Link href="/resources/blog/qualified-leads-vs-cost-per-lead-b2b" className={articleLink}>CPL and CPQL guidance</Link> will assist in identifying correct denominator values.</p>
      </BlogSection>

      <BlogSection id={contents[5].id} title="When should you move from interest to broad targeting?">
        <p>If your offer is creating suitable demand, tracking is accurate and broad targeting can be economically tested, then move to broad. Although early form completions should prompt an investigation into lead quality, these in themselves are insufficient grounds for confirming economic viability of broad targeting.</p>
        <ul className={articleList}>
          <li>Following verification of your qualification and CRM delivery processes, assess whether your staff can manage extra communication and appointment workload.</li>
          <li>Undertake broad targeting testing within a defined budget and review period.</li>
          <li>In addition to initial CPL analysis, analyse mature qualified leads and subsequent sales.</li>
          <li>Depending on the test results and within set cost limits, continue, amend or discontinue broad targeting.</li>
        </ul>
        <p><Cite href={sources[1].href}>Meta’s Conversions API for CRM training</Cite> includes information on linking CRM data and qualifying lead focussed optimisation. To effectively analyse further, there needs to be accurate, allowable data and enough strong signals. However, this does not automatically result in improved performance. Prior to amending the conversion event your campaign analyses, refer to our <Link href="/resources/blog/crm-based-optimization-meta-ads-b2b" className={articleLink}>CRM driven optimisation guidance</Link>.</p>
      </BlogSection>

      <BlogSection id={contents[6].id} title="What to investigate if broad targeting is resulting in poor quality leads?">
        <ul className={articleList}>
          <li>Investigate a sample of sub-standard leads and refine your audience.</li>
          <li>Look for a poorly defined offer; misleading creative; inappropriate location; insufficient form fields; and/or duplicate and/or variable follow-up.</li>
          <li>Address issues in line with identified causes. Targeting alone cannot resolve all elements of these problems.</li>
        </ul>
        <h3>Investigate offer and qualification</h3>
        <ul className={articleList}>
          <li>Ensure that your ad and page both clearly define your service and target customer.</li>
          <li>Include relevant questions to aid lead routing and/or qualification.</li>
          <li>Assess the effect of extra form fields using the same qualification criteria. Fewer leads do not automatically equate to higher quality leads.</li>
        </ul>
        <h3>Assess post-enquiry resources and feedback</h3>
        <ul className={articleList}>
          <li>Establish whether increased enquiry levels have adversely affected your staff’s ability to communicate and therefore reduced contact rates.</li>
          <li>Prior to designating leads as poor-fit, analyse outstanding leads and responses.</li>
          <li>Log qualification and reasons for lead loss. This will inform future campaign decisions.</li>
        </ul>
        <p>For health and other restricted areas, analyse allowable audiences, statements and data application for your particular service. Do not set up audiences based on sensitive interests and never share sensitive personal data via tracking. As part of lead quality analysis, utilise our <Link href="/services/meta-ads" className={articleLink}>Meta Ads</Link> and <Link href="/services/crm-tracking-nurture" className={articleLink}>CRM tracking and nurturing services</Link>.</p>
      </BlogSection>

      <BlogSection id={contents[7].id} title={contents[7].label}>
        <FAQ faqs={faqs} />
      </BlogSection>

      <BlogSection id={contents[8].id} title={contents[8].label}>
        <p>The references support platform rules and measurement concepts. The decision frameworks are editorial guidance; any worked numbers are explicitly hypothetical.</p>
        <SourceList sources={sources} />
      </BlogSection>
    </BlogArticle>
  );
}
