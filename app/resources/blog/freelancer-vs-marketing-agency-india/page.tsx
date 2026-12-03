import type { Metadata } from "next";
import Link from "next/link";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { BlogComparisonTable } from "@/components/BlogComparisonTable";
import { Cite, SourceList } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/freelancer-vs-marketing-agency-india";
const title = "Should you select a freelancer or agency to run your advertising?";
const description = "In relation to function, expertise, cost and account ownership, analyse the pros and cons of a freelancer and an agency. Then use our recruitment checklist.";
const published = "2026-10-19";
const updated = "2026-12-03";

export const metadata: Metadata = pageMetadata({ title, description, path });

const contents = [
  {"id": "define-the-work", "label": "Function"},
  {"id": "freelancer-fit", "label": "When is a freelancer suitable for running advertising?"},
  {"id": "agency-fit", "label": "When is an agency team suitable?"},
  {"id": "responsibility-matrix", "label": "Ownership of landing pages, creative and tracking and sales feedback"},
  {"id": "cost-comparison", "label": "How to analyse the true cost in India"},
  {"id": "account-ownership", "label": "Who should own advertising accounts, pages and data?"},
  {"id": "hiring-questions", "label": "What to ask a freelancer or agency?"},
  {"id": "trial-and-decision", "label": "What to include in an initial meeting?"},
  {"id": "faqs", "label": "Frequently asked questions"},
  {"id": "sources", "label": "References and further information"},
];

const faqs = [
  {"question": "Should I employ a freelancer or agency for my small business?", "answer": "Like a freelancer, an agency can be suitable depending on function requirements. Where your team can provide other functions then a freelancer can be appropriate. Alternatively, if there is a requirement for integrated services covering campaigns, creative, landing pages and tracking then an agency can be suitable. Analyse function capability, availability, ownership and cost."},
  {"question": "Are freelancers always less costly than agencies?", "answer": "Not necessarily. Again analyse function requirements. Also, separately cost media management, creative, landing pages, software and co-ordination services. Even if a freelancer’s media management cost is lower than that of an agency, overall cost may be greater if other essential functions are not provided."},
  {"question": "Can a freelancer undertake landing page and CRM functions?", "answer": "Yes, either themselves or alongside other external parties. Request samples of function provision. Ascertain who will perform functions, how these will be implemented and what support will be given. Do not assume function capability simply from a title."},
  {"question": "Should our business maintain access to advertising accounts?", "answer": "Yes. Your business should have suitable access to its own resources. Prior to commencement, also agree external access provision and withdrawal procedures for relevant platforms. Further, define billing, reporting, creative and data sign off requirements within function scope."},
  {"question": "When should we analyse a new advertising supplier?", "answer": "Periodically review function provision in line with agreed timings. Then analyse sales prospect and customer outcomes once there has been sufficient, relevant function activity and time for the sales process. Again, tailor review timings to both your advertising and purchasing cycle rather than adhering to a fixed number of days."},
];

const sources = [
  {"label": "Google Ads Help – Account access", "href": "https://support.google.com/google-ads/answer/9978556?hl=en"},
  {"label": "Google Ads Help – Disconnecting accounts from a manager account", "href": "https://support.google.com/google-ads/answer/7456531?hl=en"},
];

const relatedArticles = [
  {"href": "/resources/blog/full-service-vs-ads-only-marketing-agency", "title": "Full service v ads Only Marketing Agency", "description": "Sincerely explaining the difference between a full service and an ads Only Marketing Agency. As lead quality is a function, an ads only agency will be unable to rectify problems relating to both landing pages and your CRM."},
  {"href": "/resources/blog/how-to-choose-b2b-meta-ads-agency-india", "title": "How to select a B2B Meta Ads agency in India", "description": "Here are 6 key questions to ask when selecting a B2B Meta Ads agency in India. Alongside this, we set out ideal responses and analyse what agencies charge."},
  {"href": "/resources/blog/b2b-meta-ads-agency-cost-india", "title": "Meta Ads agency cost", "description": "First analyse what is included in a quote. Then detail a rupee cost. Investigate differing cost structures and include an example. Finally, refer to a key checklist for quotes."},
];

const articleLink = "font-medium text-[#164E50] underline decoration-[#CDEECD] underline-offset-4 transition hover:text-[#103D3F]";
const articleList = "list-disc space-y-3 pl-6 marker:text-[#164E50]";

export default function ArticlePage() {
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
      category={"Selecting an agency"}
      summary={"Where your team can provide other services a freelancer can be suitable. An agency can be suitable where there is a requirement for integrated services covering campaigns, creative, landing pages and CRM. Analyse the function, ownership and cost involved."}
      labels={{
        categoryEyebrow: "Selecting an agency",
        quickAnswer: "In short",
        exploreGuide: "Analysis",
        contents: "On this page you will find information relating to:",
        relatedHeading: "Continue Reading",
        ctaEyebrow: "Speak to us at Done For You",
        previousArticleLabel: "Previous Article",
        previousArticleTitle: "Good quality leads but no sales",
        nextArticleLabel: "Next Article",
        nextArticleTitle: "Wide and interest based targetting – which to select and test",
        byline: {
          author: "Radhesh Agrawal",
          role: "Founder, Done For You",
          publishedDate: "19th October 2026",
        },
      }}
      ctaTitle={"Analyse function requirements for advertising"}
      ctaText={"Share information about your proposition, budget and resources. Also, identify functions that can be internally owned. DFY can analyse function requirements for campaigns, creative, landing pages, tracking and contact, and advise on where external function provision is unnecessary."}
      ctaLabel={"Book a call"}
    >
      <BlogSection id={contents[0].id} title={"Function"}>
        <ul className={articleList}>
          <li>List the functions that need performing. These may include: campaigns, creative, landing pages, tracking and CRM. Differentiate between a mature, specialist campaign and a developing lead generation set up.</li>
          <li>Allocate the right functions. Poor function ownership can cause a delay to a service launch even if a low rate is charged.</li>
        </ul>
        <p>As we are an agency, we are analysing from this viewpoint. However, the analysis should remain neutral and recognise that a well-functioning freelancer, operating within a clearly defined function, can be more suitable than an agency which is not functioning to the required standard.</p>
        <BlogComparisonTable
          caption={"Analyse function"}
          headers={["Function", "Who to specify", "What to ask for"]}
          rows={[
            ["Campaign", "Advertising channels, proposition, area and set up together with amendments", "Appropriate account tour (with confidentiality maintained)"],
            ["Creative", "Type, ideas and provision. Number of allowed amendments", "Samples and details of testing approach"],
            ["Landing Page", "Text, design and build. Mobile device testing. Ownership", "Live landing page and conversion statistics"],
            ["Tracking and CRM", "Lead generation, events, stages and reporting", "Explanation of data flow and verification"],
            ["Contact and sales", "Who makes contact with enquirers and analyses the outcome.", "Owner, method of contact and feedback pattern"],
          ]}
        />
        <ul className={articleList}>
          <li>Analyse which functions can be owned internally and which must be outsourced.</li>
          <li>Even if various suppliers are used, allocate an owner for each function within the service.</li>
          <li>Employ the <Link href="/resources/blog/full-service-vs-ads-only-marketing-agency" className={articleLink}>‘full-service’ v ‘ads only’ analysis</Link> so that function can be analysed independently of the recruitment approach.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[1].id} title={"When is a freelancer suitable for running advertising?"}>
        <p>If there is a clearly defined, specialist function that can be undertaken and your team can provide or co-ordinate other functions, then a freelancer can be suitable. For instance, a member of internal staff could co-ordinate offer, landing pages and CRM. An external media buyer might specialise in a particular advertising channel.</p>
        <ul className={articleList}>
          <li>The specialist has the correct experience and can explain their approach.</li>
          <li>Function fits within the freelancer’s availability and the agreed communications timetable.</li>
          <li>Your team can assess work, provide resources and manage function ownership.</li>
          <li>There is a process in place for dealing with absence and for urgent account issues. Also, there should be a transition procedure.</li>
          <li>Ascertain if the freelancer is also providing strategic direction and co-ordinating other functions, or if they are only undertaking a particular function.</li>
          <li>Rather than presuming function capability based on a title, analyse how this is performed.</li>
          <li>Verify both function capability and individual availability.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[2].id} title={"When is an agency team suitable?"}>
        <ul className={articleList}>
          <li>If there is a requirement for integrated functions for campaigns, creative, landing pages and reporting then an agency team can be suitable.</li>
          <li>Ascertain whether your team wishes to co-ordinate external suppliers or whether this should be carried out by an agency team.</li>
          <li>Ensure that the right functions are being provided for.</li>
          <li>Interview members of the agency’s campaign and delivery teams.</li>
          <li>Clarify overall function ownership. Also, identify how cross-functional issues will be managed.</li>
          <li>Personally analyse function capability and availability. Neither team size nor an impressive sales pitch demonstrates these.</li>
        </ul>
        <h3>{"Analyse the agency’s approach"}</h3>
        <ul className={articleList}>
          <li>Does it employ staff, use freelancers or partner with another body?</li>
          <li>How is function quality assessed? Also, what is the absence management process?</li>
          <li>Define review timings and the escalation procedure. As above, apply this analysis to a freelancer too.</li>
        </ul>
        <p>If you can both recruit and manage staff then in-house appointment can be suitable where there is regular work. Include within your analysis the management and supplementary skills that the new member of staff will require.</p>
        <p>However, do not presume that one person can undertake all functions within your marketing function.</p>
      </BlogSection>

      <BlogSection id={contents[3].id} title={"Who should own landing pages, creative and tracking and sales feedback?"}>
        <ul className={articleList}>
          <li>Identify function owners prior to commencement.</li>
          <li>Use defined roles rather than generic phrases such as ‘marketing team’.</li>
          <li>Designate an individual to manage cross-functional issues.</li>
        </ul>
        <p>Below is an example of function ownership. Amend this to reflect the actual proposal.</p>
        <BlogComparisonTable
          labelledBy="responsibility-matrix-heading"
          headers={["Function", "Potential function owner", "Business function"]}
          rows={[
            ["Offer and suitability", "Business (with marketing and sales involvement)", "Define what can be sold, who is suitable and ensure accuracy"],
            ["Campaign Set up and optimisation", "Freelancer or agency media buyer", "Approvals for function scope, expenditure and resources"],
            ["Creative and landing page", "Internal staff or dedicated external functions", "Provide accurate resources and obtain approvals"],
            ["Tracking and lead generation", "Named delivery function owner", "Confirm access, data permissions and lead ownership"],
            ["Contact and sales", "Sales or booking team (unless otherwise externally contracted)", "Note outcomes and feed back valuable information"],
            ["Reporting and analysis", "Account owner", "Analyse sales pipeline and determine subsequent action"],
          ]}
        />
        <p>Note that this is an example only. Replace this with the actual proposal. If a freelancer or agency is offering qualified leads then analyse how qualification is determined. Also, ascertain who verifies this and how multiple or conflicting outcomes are managed.</p>
        <p>Refer to our <Link href="/resources/blog/how-to-measure-marketing-agency-performance" className={articleLink}>agency performance analysis guide</Link> to analyse reporting so that it can be related to outcomes.</p>
      </BlogSection>

      <BlogSection id={contents[4].id} title={"How to analyse the true cost in India?"}>
        <ul className={articleList}>
          <li>Obtain quotes in the same currency and timescale.</li>
          <li>Break down costings for media, media management, creative, landing pages, software and tax.</li>
          <li>Analyse function and service equivalence in addition to initial retainer cost.</li>
        </ul>
        <h3>{"Example function analysis"}</h3>
        <ul className={articleList}>
          <li><strong>Quote A</strong> – ₹20,000 per month media management cost, plus ₹8,000 for creative and ₹4,000 for tracking support. Total non-tax cost of ₹32,000 for ongoing services.</li>
          <li><strong>Quote B</strong> – Non-tax cost of ₹30,000 for the same package of functions.</li>
          <li><strong>Analysis</strong> – Despite the higher media management cost, quote B is overall cheaper than quote A as function and service equivalence is maintained.</li>
        </ul>
        <ul className={articleList}>
          <li>Please note that these costs are purely for illustration. They are neither indicative of Indian market rates, nor of DFY’s rates. In addition, they are not typical freelancer or agency costs.</li>
          <li>Both quotes should also have the same media expenditure added.</li>
          <li>Analyse start up, incomplete function and inter-supplier co-ordination costs too. Then compare options.</li>
        </ul>
        <p>Ascertain account, creative, reporting and additional cost triggers. Refer to our in-depth <Link href="/resources/blog/b2b-meta-ads-agency-cost-india" className={articleLink}>‘Meta Ads agency cost’ guide</Link> for further information on analysing costings.</p>
      </BlogSection>

      <BlogSection id={contents[5].id} title={"Who should own advertising accounts, pages and data?"}>
        <ul className={articleList}>
          <li>Prior to commencement, agree account ownership and the approach for granting and withdrawing external access to accounts.</li>
          <li>Ensure that your business has appropriate access to internally-owned resources. Also, agree access to data and analyse expenditure and performance.</li>
          <li>Ascertain how access to accounts will be provided to, and withheld from, external parties using the relevant platform facilities.</li>
        </ul>
        <p>Google has <Cite href={sources[0].href}>information on account access options</Cite>. Further, its <Cite href={sources[1].href}>guidance on managing a manager account</Cite> includes information on how to disconnect a client account from a manager account. Again, these are separate from your commercial relationship with an external party.</p>
        <ul className={articleList}>
          <li>Detail the relevant advertising account, your business portfolio, analytics property, website domain and CRM and billing information.</li>
          <li>Also, clarify who owns externally-provided landing pages and creative. Include information on source files and/or exports.</li>
          <li>Define who within your team can access reporting and customer information during the relationship.</li>
          <li>Agree a sign-off procedure detailing access, resources and outstanding actions.</li>
          <li>Provide access according to function.</li>
          <li>Never share one personal account password with more than one person.</li>
          <li>Always maintain direct access to your advertising accounts. Do not rely solely on a supplier’s dashboard for expenditure visibility.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[6].id} title={"What to ask a freelancer or agency?"}>
        <ol className="list-decimal space-y-3 pl-6 marker:text-[#164E50]">
          <li>Who will undertake functions? Can you meet the relevant campaign and delivery personnel?</li>
          <li>Which aspects of our current issue fall within and outside function scope? Which should be undertaken by our team and/or other suppliers?</li>
          <li>How will you qualify enquirers, sales prospects and customers? Please provide an example and associated background, cost parameters and constraints.</li>
          <li>What procedures are in place if there are issues with lead generation integration or if the nominated function owner is absent?</li>
          <li>Which resources and accounts will be owned by us? What will we receive upon sign off?</li>
          <li>What are review timings? What additional costs may arise? What are sign off conditions?</li>
        </ol>
        <p>Excellent responses can often be documented. For function and reporting queries, consult our <Link href="/resources/blog/how-to-choose-b2b-meta-ads-agency-india" className={articleLink}>B2B Meta Ads agency recruitment guide</Link> and our <Link href="/resources/blog/meta-ads-agency-red-flags" className={articleLink}>agency red flag analysis</Link>. Do not rely merely on badges or a low CPL image when analysing function capability.</p>
      </BlogSection>

      <BlogSection id={contents[7].id} title={"What to include in an initial meeting?"}>
        <ul className={articleList}>
          <li>Define a function that can be undertaken and analysed. This may be an analysis exercise, set up function or a specific campaigns timescale.</li>
          <li>Prior to meeting, agree function, access, communications and success criteria. Also, decide review timings.</li>
          <li>Tailor review timings to both your sales process and expected data volumes.</li>
        </ul>
        <ul className={articleList}>
          <li><strong>Function review</strong> – Confirm that landing pages, campaigns and tracking are all correctly set up and functioning.</li>
          <li><strong>Performance expectations</strong> – Ensure that there is sufficient, relevant function activity together with adequate time for sales progression, so that sales prospect acquisition performance can be analysed.</li>
          <li><strong>Constraints</strong> – Neither an agency nor a freelancer can be assured of all market reactions.</li>
        </ul>
        <p>Select the supplier who can demonstrate the most appropriate function capability, availability and ownership for your function requirements at a suitable overall cost. If your team can largely internally own functions then perhaps just a specialist is required. However, if there are multiple functions requiring integrated management then consider agreeing a precisely defined <Link href="/b2b-lead-generation-agency" className={articleLink}>B2B lead generation function</Link> rather than simply acquiring a ‘full-service’ option.</p>
      </BlogSection>

      <BlogSection id={contents[8].id} title={"Frequently asked questions"}>
        <FAQ faqs={faqs} />
      </BlogSection>

      <BlogSection id={contents[9].id} title={"References and further information"}>
        <p>Google’s website has information on account access and on managing a manager account. Our recruitment analysis is advisory in nature. Also, our cost analysis is for illustration only and is not based on market research.</p>
        <SourceList sources={sources} />
      </BlogSection>
    </BlogArticle>
  );
}
