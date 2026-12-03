import type { Metadata } from "next";
import Link from "next/link";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { BlogComparisonTable } from "@/components/BlogComparisonTable";
import { Cite } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/google-ads-search-terms-clinics";
const title = "Google Ads search terms – analysing clinic related searches and filtering unrequired searches";
const description = "Analyse search terms for a clinic by service, location and appointment purpose. Analyse alongside a worksheet, negative keywords and conversion data.";
const published = "2026-10-19";

export const metadata: Metadata = pageMetadata({ title, description, path });

const contents = [
  { id: "appointment-intent", label: "What indicates a search is appointment related?" },
  { id: "query-worksheet", label: "How to analyse common clinic search terms" },
  { id: "negative-keywords", label: "How should clinics implement negative keywords without incorrectly filtering?" },
  { id: "page-and-ad", label: "What action to take if search terms are relevant but do not convert?" },
  { id: "review-cadence", label: "How frequently should clinic search terms be analysed?" },
  { id: "measurement-worksheet", label: "What to include in your search terms analysis sheet?" },
  { id: "faqs", label: "Common questions" },
];

const searchTermRows = [
  ["dental clinic near me", "Search likely to find nearby clinic", "Investigate following analysis of location, page and conversion data"],
  ["dentist jobs Pune", "Job seeking", "Filter from appointment focused campaign if not relevant to your recruitment activity"],
  ["dental course after 12th", "Study", "Filter if clinic is not advertising study provision"],
  ["dental implant cost Pune", "Service and cost information", "Investigate if service includes dental implants. Provide suitable background information on both consultation and cost"],
  ["emergency dentist open now", "Urgent appointment", "Only advertise if clinic can indeed respond immediately to such searches"],
  ["dental clinic other city", "Potentially incorrectly located", "Analyse service area and location settings prior to investigation"],
];

const negativeKeywordRows = [
  ["Broad negative\ndentist jobs", "Any sequence of the keyword pair", "dentist vacancy Pune (lacks the word ‘jobs’)"],
  ["Phrase negative\n\"dentist jobs\"", "Keyword pair in this sequence", "dentist vacancy Pune (phrase not in sequence)"],
  ["Exact negative\n[dentist jobs]", "Complete match", "dentist jobs Pune (supplemental words also present)"],
];

const reviewSheetRows = [
  ["Search term/keyword/match type", "Distinguishes between searches and keywords", "Enables analysis of relevance"],
  ["Campaign/ad group/location/page", "Identifies where search terms were analysed", "Allows service and/or page related issues to be addressed"],
  ["Cost/valid search terms/conversions", "Links expenditure to conversions", "Enables assessment of beneficial acquisition (as opposed to click based) activity"],
  ["Analysis type, action and negative keyword level", "Describes why decisions were taken", "Enables negative keyword analysis within context"],
  ["Date ranges and timeframe", "Displays data age", "Prevents comparison between recently analysed and older data"],
];

const faqs = [
  {
    question: "Is a clinic’s search term list equivalent to its keyword list?",
    answer: "No. Whilst a search term is a search which has been undertaken, a keyword is a word or phrase used by an advertiser for targeting purposes. The search terms report can therefore assist in analysing whether permitted searches are relevant to a clinic’s service, location and appointment purpose.",
  },
  {
    question: "Should a clinic filter all cost related search terms?",
    answer: "No. Cost related search terms may originate from individuals analysing whether they can afford an appointment or treatment. Analyse service relevance, suitable page information and then conversion data to determine whether to filter such search terms.",
  },
  {
    question: "Can exact match prevent access to inappropriate search terms?",
    answer: "No. Good exact match can also recognise searches which are semantically or in purpose, similar. Again, analyse search terms, negative keywords, locations and conversions even if exact match is being used.",
  },
  {
    question: "Why am I unable to view all search terms?",
    answer: "Google does not display all search terms due to its minimum activity criteria – again for privacy reasons. Use the search terms report as indicative data. In addition, analyse campaign wide data to further inform analysis.",
  },
  {
    question: "Should a clinic have a general negative keyword list?",
    answer: "Yes, but only where all negative keywords are suitable for all campaigns to which they are applied. For example, job and/or study related keywords may not be relevant to appointment focussed advertising. However, they may be appropriate for a service focussed campaign. Analyse both negative keyword relevance and potential issues before implementing a general list.",
  },
];

const searchTermsHelp = "https://support.google.com/google-ads/answer/2472708?hl=en-GB";
const negativeKeywordsHelp = "https://support.google.com/google-ads/answer/2453972?hl=en";
const articleLink = "font-medium text-[#164E50] underline decoration-[#CDEECD] underline-offset-4 transition hover:text-[#103D3F]";
const articleList = "list-disc space-y-3 pl-6 marker:text-[#164E50]";

export default function ArticlePage() {
  return (
    <BlogArticle
      path={path}
      title={title}
      description={description}
      category="Google Ads"
      published={published}
      updated="2026-12-03"
      summary={"Analyse search terms in relation to service, location and purpose. Although you should avoid unneeded searches, analyse cost and/or information searches before deciding whether to filter them. Assess quality by analysing valid searches and conversions. A good keyword selection cannot guarantee that a search term is necessarily suitable for your clinic. So analyse search terms rather than just keywords."}
      contents={contents}
      faqs={faqs}
      labels={{
        quickAnswer: "Executive summary",
        exploreGuide: null,
        byline: {
          author: "Radhesh Agrawal",
          role: "Done For You founder",
          publishedLabel: "Published:",
          publishedDate: "19th October 2026",
        },
      }}
      ctaTitle={null}
    >
      <div id="terms-vs-keywords" className="scroll-mt-36 space-y-5 border-b border-[#dfe6df] pb-9 text-[17px] leading-8 text-[#465163] sm:pb-12 sm:text-lg">
        <p className="rounded-xl border-l-4 border-[#88DE7B] bg-[#EEF8EE] px-5 py-4 text-base leading-7 text-[#164E50]"><strong>Important note</strong> – Due to privacy concerns, <Cite href={searchTermsHelp}>Google does not always show all search terms in the search terms report</Cite>. Therefore, although the displayed search terms can be informative, they will not necessarily represent an exhaustive list.</p>
        <p>Within your Google Ads account, analyse search terms. Include a suitable timescale and ensure that you also analyse campaign, ad group, keyword and cost and conversion data. Although the headings within Google Ads can differ, the aim is to analyse a search term and its resulting page and conversion.</p>
      </div>

      <BlogSection id={contents[0].id} title={contents[0].label}>
        <ul className={articleList}>
          <li><strong>Service relevance</strong> – Does the search relate to a service or service element which your clinic does, or does it presume that such a service is undertaken? Do not presume that such a service is available just because it is associated with your clinic.</li>
          <li><strong>Location relevance</strong> – Is your clinic suitably located for the individual’s probable need? Analyse both location and named locations in search terms.</li>
          <li><strong>Appointment relevance</strong> – Search terms including the words clinic, appointment, consultation and doctor may reflect someone’s inclination to make contact. However, this is not a definite indicator that an appointment will then be made.</li>
          <li><strong>Time relevance</strong> – Should the search express urgency, an appropriate page and staff must be available to deal with the situation immediately.</li>
          <li><strong>Conversion analysis</strong> – Compare valid searches, conversions and attendances (where possible). Again, avoid analysing confidential health data from Google Ads. Alongside analysing the appointment process, analyse overall conversion data.</li>
        </ul>
        <p>Although a cost search could display serious interest in a service or treatment, and information searches may need pertinent data to enable an appointment to be requested, analyse search terms in relation to your clinic’s service and campaign aims. Not all non-converting search terms should be assumed to be unhelpful.</p>
      </BlogSection>

      <BlogSection id={contents[1].id} title={contents[1].label}>
        <p><strong>Note</strong> – These are example search terms only. They are not drawn from a client’s Google Ads account and so cannot be guaranteed to correlate to keywords. The worksheet demonstrates how to analyse a search term.</p>
        <BlogComparisonTable
          caption={"Example clinic search terms analysis worksheet"}
          headers={["Search term", "First analysis", "Investigation decision"]}
          rows={searchTermRows}
        />
        <ul className={articleList}>
          <li>Attach a reason to each analysis decision, along with details of who undertook the analysis and when. Without added context, negative keywords can inadvertently filter future service related campaigns.</li>
          <li>Compare the invalid service search terms identified through reception data with valid search terms that did not convert, in order to analyse why certain searches did not convert.</li>
          <li>Analyse pages – Even if a search term such as ‘dental implant cost’ was analysed and found to have been directed to a generic page, this may highlight incorrect page relevance rather than an unhelpful search term.</li>
          <li>Analyse at the right level. Small search term samples are unlikely to provide reliable conversion data. Where relevant, analyse like search terms together.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[2].id} title={contents[2].label}>
        <p><Cite href={negativeKeywordsHelp}>Negative keywords operate according to broad, phrase and exact match rules</Cite>. Below are examples of negative keywords for a Search appointment focussed campaign. Please note that this is not representative of a clinic’s ideal negative keyword selection. It is for demonstration purposes only and assumes that the clinic is not recruiting dentists.</p>
        <div className="[&_tbody_th]:whitespace-pre-line">
          <BlogComparisonTable
            caption={"Examples of negative keywords for a clinic’s Search campaign"}
            headers={["Negative keyword", "Will filter", "Will NOT filter"]}
            rows={negativeKeywordRows}
          />
        </div>
        <ul className={articleList}>
          <li>Only apply negative keywords at ad group, campaign and/or account level where this is correct. A negative keyword relating to study may incorrectly filter appointment focussed advertising. However, it may be appropriate for a study focussed campaign.</li>
          <li>Be discerning. Although Google states that it does not generalise or associate negative keywords, add relevant alternative keywords. Also include both singular and plural versions of key words. Case and spelling variations are automatically recognised in line with current Google guidelines.</li>
          <li>Avoid over-filtering. Broad negative keywords such as ‘cost’ and ‘price’ can erroneously filter out beneficial searches relating to cost. Firstly analyse relevance and conversion data.</li>
          <li>Log decisions. Details should include the search term, negative keyword, match type and level at which the negative keyword was applied. Added context will allow another analyst to, or enable you to, revisit decisions.</li>
          <li>Ensure there are no unwanted filters. Prior to implementing a general negative keyword list, confirm that it does not incidentally filter your clinic’s name, service provision and/or location related search terms.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[3].id} title={contents[3].label}>
        <ol className="list-decimal space-y-3 pl-6 marker:text-[#164E50]">
          <li><strong>Confirm advertising details.</strong> Ensure that the service, doctor and price and opening times information shown is accurate. Incorrect advertising can cause people to click on an advertisement, but your clinic may then be unable to convert this traffic.</li>
          <li><strong>Analyse pages.</strong> Clearly display relevant service and true location information. Display a simple appointment process and details of how conversions are confirmed. Refer to our <Link href="/resources/blog/clinic-landing-page-conversion" className={articleLink}>clinic landing page guide</Link> for further analysis of pages.</li>
          <li><strong>Investigate digital functionality.</strong> Send a controlled test search and confirm that the appropriate reception staff are receiving it. Only recognise a successful form submission.</li>
          <li><strong>Investigate reception activity.</strong> Analyse reception contacting, response speed and appointment availability. Remember that the failure to respond to an enquiry does not automatically indicate that the person is not a suitable patient.</li>
          <li><strong>Investigate data.</strong> Remember that although a search term can cause a call to be initiated, this does not necessarily mean that the call was successfully completed. Similarly, a form request does not always equate to a face-to-face consultation. Analyse these activities separately.</li>
        </ol>
        <p>Treat <Link href="/services/clinic-lead-generation" className={articleLink}>clinic lead creation</Link> and <Link href="/services/google-ads" className={articleLink}>Google Ads</Link> as integrated elements of your clinic’s acquisition strategy. However, alterations to keywords will not resolve all conversion problems.</p>
      </BlogSection>

      <BlogSection id={contents[4].id} title={contents[4].label}>
        <ul className={articleList}>
          <li>When setting up or significantly altering a campaign, analyse data regularly. Typically this is on a daily, or every few days basis, particularly if an irrelevant search term is costly to your clinic. Again, this is not dictated by platforms but is good practice.</li>
          <li>For a steady running campaign, analyse data at a regular interval. The frequency will depend on factors such as expenditure, search term data, service provision and conversion timing. Continually monitor for digital functional and expenditure anomalies.</li>
          <li>Immediately filter evidently incorrect search terms. For example, job and/or study related search terms can typically be swiftly filtered as they are clearly not relevant to a clinic’s campaign.</li>
          <li>Allow time for borderline search terms. A single click on a relevant search term relating to cost or consultation, which does not result in a conversion, is inconclusive. Again, analyse like search terms and ensure that you analyse data across an appropriate timeframe.</li>
          <li>Also analyse post negative keyword implementation. Investigate both the volume of relevant and unhelpful search terms. Even if CPL is decreasing, if conversions are becoming of poorer quality, it may not be wise to continue with a negative keyword.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[5].id} title={contents[5].label}>
        <BlogComparisonTable
          labelledBy="measurement-worksheet-heading"
          headers={["Analysis sheet column", "Analysis purpose", "Demonstrates"]}
          rows={reviewSheetRows}
        />
        <ul className={articleList}>
          <li>Ensure that you consistently identify valid search terms. Remove spam and duplicates. Then compare expenditure data.</li>
          <li>To analyse media expenditure per conversion, divide attributed advertising expenditure by the number of validated conversions for a particular enquiry cohort. Note any issues with attribution. Also, analyse media expenditure separately from agency charges (unless these are specifically included).</li>
          <li>If no conversions have yet been made, detail expenditure and the number of searches which did not convert. As no conversions have occurred, it is not possible to calculate cost per conversion.</li>
          <li>Before altering match types, refer to our <Link href="/resources/blog/broad-phrase-exact-match-google-ads" className={articleLink}>guide on broad, phrase and exact match</Link>. Analysis of search terms is still valuable, irrespective of match type.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[6].id} title={contents[6].label}>
        <FAQ faqs={faqs} />
      </BlogSection>
    </BlogArticle>
  );
}
