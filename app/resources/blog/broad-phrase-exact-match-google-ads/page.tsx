import type { Metadata } from "next";
import Link from "next/link";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { BlogComparisonTable } from "@/components/BlogComparisonTable";
import { Cite, SourceList } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/broad-phrase-exact-match-google-ads";
const title = "Using Google Ads broad, phrase and exact match for lead generation";
const description = "See how broad, phrase and exact match function. Consider the impact of search intent, Smart Bidding and negatives and how to effectively track quality in your testing.";
const published = "2026-10-19";
const updated = "2026-12-03";
export const metadata: Metadata = pageMetadata({ title, description, path });

const contents = [
  {"id": "match-type-comparison", "label": "Differences between broad, phrase and exact match"},
  {"id": "intent-example", "label": "Semantics match"},
  {"id": "phrase-exact-use", "label": "When to use phrase and exact match"},
  {"id": "broad-smart-bidding", "label": "When to test broad match with Smart Bidding"},
  {"id": "negative-match", "label": "Can negative keywords behave in the same way as positive match types?"},
  {"id": "test-design", "label": "How to effectively test different match types"},
  {"id": "quality-example", "label": "Why a lower CPL may not be best?"},
  {"id": "google-vs-meta", "label": "Is Google broad match the same as Meta’s broad targeting?"},
  {"id": "faqs", "label": "FAQs"},
  {"id": "sources", "label": "References and additional resources"},
];

const faqs = [
  {"question": "Does exact match only display ads for an exact keyword?", "answer": "No. Positive exact match can include searches with the same meaning or intent. It is the narrowest of broad, phrase and exact, but it is not limited to one literal query."},
  {"question": "Should all Google Ads accounts initially use phrase and exact match?", "answer": "No. Choose the initial setup using the offer, query coverage, measurement readiness, bidding strategy and affordable test scope. Phrase and exact can be useful, but there is no mandatory progression that every account must follow."},
  {"question": "Can broad match generate quality B2B leads?", "answer": "It can, but that outcome needs measurement. Evaluate broad match with Smart Bidding, accurate conversion goals, relevant pages and negative-keyword review. Judge qualified outcomes and economics rather than lead count alone."},
  {"question": "Are positive and negative exact match identical?", "answer": "No. Positive exact match uses meaning or intent. Negative exact excludes the specified query without extra words under its own exclusion rule; negatives do not inherit positive matching’s semantic expansion."},
  {"question": "When is it appropriate to conclude that a match type test has been successful?", "answer": "Decide after comparable cohorts have enough time to qualify and progress, using the budget and outcome rules agreed before the test. There is no universal number of days or leads that makes every result conclusive."},
  {"question": "Is Google broad match the same as Meta’s broad targeting?", "answer": "No. Google Search match types concern eligible searches for keywords. Meta audience inputs concern whom ads may reach. Both require good measurement, but their settings and experiments are different."},
];

const sources = [
  {"label": "Google Ads Help – Keyword match types", "href": "https://support.google.com/google-ads/answer/7478529?hl=en"},
  {"label": "Google Ads Help – Smart Bidding", "href": "https://support.google.com/google-ads/answer/6167140?hl=en"},
  {"label": "Google Ads Help – Search terms report", "href": "https://support.google.com/google-ads/answer/2472708?hl=en-GB"},
  {"label": "Google Ads Help – Negative keywords", "href": "https://support.google.com/google-ads/answer/2453972?hl=en"},
];

const relatedArticles = [
  {"href": "/resources/blog/google-ads-search-terms-clinics", "title": "Google Ads search terms – investigating clinic-related search terms and excluding unwanted terms", "description": "Investigate Search terms relating to clinic services, geography and appointments. Undertake this analysis with a worksheet, negative keywords and conversion measurement."},
  {"href": "/resources/blog/qualified-leads-vs-cost-per-lead-b2b", "title": "Qualified Leads v Cost Per Lead (for B2B)", "description": "Understand CPL, CPQL and CAC. In addition to definitions and formulae, there is a rupee example and B2B report format to evaluate lead quality."},
  {"href": "/resources/blog/broad-vs-interest-targeting-meta-ads", "title": "Choosing and testing broad or interest targeting", "description": "Consider service relevance, advertising, CRM and CPQL when deciding which Meta audience type to test. Recognise when it is appropriate to test interest and/or broad targeting."},
];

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
      updated={updated}
      summary={"Google Search broad match includes semantically linked searches, phrase match covers a keyword’s semantics (and possibly more detailed versions) and exact match relates to equivalent semantics and/or search intent. Select based on service, keywords, budget and conversion measurement effectiveness. Smart Bidding can be applied to broad match. However, no match type will ensure that only quality leads are generated and it is still vital to analyse negative keywords."}
      contents={contents}
      faqs={faqs}
      relatedArticles={relatedArticles}
      labels={{
        categoryEyebrow: "Google Ads | DFY Journal",
        quickAnswer: "Quick take",
        contents: "Use this resource",
        exploreGuide: null,
        relatedHeading: "Follow",
        ctaEyebrow: "Contact Done For You",
        previousArticleLabel: "Previous Article",
        previousArticleTitle: "Google Ads search terms – investigating clinic-related search terms and excluding unwanted terms",
        nextArticleLabel: "Next Article",
        nextArticleTitle: "Top 10 follow up tools for WhatsApp Business API (India)",
        byline: { author: "Radhesh Agrawal", role: "Founder, Done For You", publishedDate: "19/10/2026" },
      }}
      ctaTitle={"Keyword and conversion analysis"}
      ctaText={"We can review your Search campaigns, websites and CRM conversions to advise on match type. Please provide search terms and quality enquiry data to ensure that match type aligns with business performance."}
      ctaLabel={"Book a Call"}
    >
      <BlogSection id="match-type-comparison" title={"Differences between broad, phrase and exact match"}>
        <p><Cite href={sources[0].href}>Google classifies positive Search match types</Cite> according to their semantic link, and search intent. Please note that this does not ensure Search ads will be included in auctions.</p>
        <BlogComparisonTable
          caption={"Positive match type for Search Keywords"}
          headers={["Match Type and Syntax", "Definition", "Lead generation considerations"]}
          rows={[
            ["Broad: crm software", "Semantically related, not necessarily directly semantically related", "Allows exploration of wider search demand. Good conversion measurement and analysis are essential"],
            ["Phrase: \"crm software\"", "Searches that include a keyword’s semantics (possibly in a more detailed form)", "Good for where a focused service area is desired, but with some semantic flexibility"],
            ["Exact: [crm software]", "Searches with equivalent semantics and/or search intent", "While more focussed than phrase and broad match, still does not necessarily equate to an exact word match"],
          ]}
        />
        <ul className={articleList}>
          <li>Positive match types are hierarchical: broader match types include the search coverage of more focussed match types. It is not essential to include both phrase and exact match alongside broad match to gain the search coverage of all match types.</li>
          <li>Other campaign settings, negatives and policy compliance will all also influence which searches are covered. Again, whilst match type is an influencing factor, it is not the sole determinant of a campaign.</li>
          <li>Above relates specifically to Search match types. Meta audience interests and other Google campaign match types are not described here.</li>
        </ul>
      </BlogSection>

      <BlogSection id="intent-example" title={"Semantics match"}>
        <p>If service-led, for example, and promoting CRM deployment, below are indicative interpretations of searches and areas to analyse:</p>
        <BlogComparisonTable
          labelledBy="intent-example-heading"
          headers={["Search", "Interpretation", "Area for analysis"]}
          rows={[
            ["CRM setup consultant", "Potentially indicates a requirement for CRM deployment", "Service relevance, website and quality enquiry performance"],
            ["CRM software", "Implies investigation into software, and not necessarily a desire to engage a deployment consultant", "Whether or not service is relevant. Furthermore, whether subsequent outcomes justify investment"],
            ["CRM certification", "Implies training interest", "Filter out if training is not within the scope of the service being promoted"],
            ["Free CRM template", "Perhaps suggests alternative pricing or requirements", "Analyse relevance and then add broad negative keywords accordingly"],
          ]}
        />
        <ul className={articleList}>
          <li>Whilst a keyword may seemingly denote good or bad quality, a searcher could be outside of your geographic area or price bracket.</li>
          <li>Ensure your website is sufficiently focussed to convey service information, target market and next steps. Irrelevant search terms can fail to generate conversions if directed to an ill-fitting site.</li>
          <li>Whilst analysing search terms, also consider sales analysis. However, note that the <Cite href={sources[2].href}>search terms report</Cite> lacks certain privacy related information so is not wholly representative.</li>
        </ul>
      </BlogSection>

      <BlogSection id="phrase-exact-use" title={"When to use phrase and exact match"}>
        <ul className={articleList}>
          <li><strong>Focussed service</strong> – utilise more focussed match types where further semantic search terms generate leads that cannot be met.</li>
          <li><strong>Focused testing</strong> – phrase or exact match can further define search coverage. This allows analysis of both service and lead management. However, this does not assure low cost or definitive test results.</li>
          <li><strong>Focused search intent analysis</strong> – further sub-divide service areas where this impacts on advertising, website and/or business. Do not unnecessarily sub-divide an account.</li>
          <li><strong>Limited conversion measurement confidence</strong> – optimise conversion measurement prior to broadening search coverage. Although a focussed match type may reduce search coverage, it is unable to rectify misclassification of spam as good quality conversion.</li>
          <li><strong>Continual search term and negative keyword analysis</strong> – even with exact match, regularly reassess search terms and negatives. Despite ‘exact’, match should not be thought of as solely literal.</li>
        </ul>
        <p>Although not essential, you do not need to strictly follow an exact match, then phrase match and finally broad match progression. Rather, pick a match type that is appropriate for your service, conversion measurement and test affordability.</p>
      </BlogSection>

      <BlogSection id="broad-smart-bidding" title={"When to test broad match with Smart Bidding"}>
        <p>Google stresses that <Cite href={sources[0].href}>Smart Bidding is highly important for broad match</Cite>. <Cite href={sources[1].href}>Good conversion measurement</Cite> is particularly highlighted. As a lead generating business, therefore, good quality measurement of your business objective should be analysed first, before increasing search coverage.</p>
        <h3>{"Business objective"}</h3>
        <p>Recognise the difference between enquiry, quality lead, prospect and customer. Establish which of these is optimisable and technically viable for optimisation.</p>
        <h3>{"Good quality measurement"}</h3>
        <p>Remove duplicate, erroneous and obviously poor quality conversions. Also, ensure that subsequent CRM related conversions can be consistently attributed (where possible).</p>
        <h3>{"Appropriate timing"}</h3>
        <p>Analyse the timings between a searcher clicking on an ad, then enquiring and qualifying. Poor or inconsistent conversion timing can complicate measurement and bidding.</p>
        <h3>{"Suitable service and geography"}</h3>
        <p>Despite increased search coverage, a business must still be able to provide its service in its service areas.</p>
        <h3>{"Affordable testing"}</h3>
        <p>Establish a budget. Alongside this, identify test analysis criteria that can be maintained given potential conversion timing delays. Again, there is no universal figure for the ideal number of leads and/or timescale for all accounts.</p>
        <p>Should conversion measurement require development, initially consult our <Link href="/resources/blog/crm-tracking-setup-for-service-businesses" className={articleLink}>CRM conversion measurement guide</Link>. We also offer a <Link href="/services/crm-tracking-nurture" className={articleLink}>conversion and nurturing service</Link>. Greater form completions do not necessarily yield better training measurement data.</p>
      </BlogSection>

      <BlogSection id="negative-match" title={"Can negative keywords operate as positive match types?"}>
        <p>No. Negative and positive match types are governed by <Cite href={sources[3].href}>differing Google guidelines</Cite>. Unlike positive match, negative Search match does not inherit semantic linking.</p>
        <ul className={articleList}>
          <li><strong>Negative broad</strong> – All negatives must be present, in any sequence.</li>
          <li><strong>Negative phrase</strong> – The designated phrase must be in the same sequence. Additional words can also be in the search.</li>
          <li><strong>Negative exact</strong> – Words must be in the nominated sequence and no extra words can be included.</li>
          <li><strong>Variations</strong> – Negative match does not inherently extend to near-synonyms or alternative spellings. Therefore, add relevant variations and singular/plural words as necessary. Currently, Google automatically takes into account case and spelling errors.</li>
          <li><strong>Coverage</strong> – Intentionally apply negatives at ad group, campaign and/or wider levels. Ensure that negatives do not prevent a service that is actually provided by another campaign.</li>
        </ul>
        <p>For instance, a broad negative keyword of ‘CRM jobs’ would block searches for ‘jobs using CRM’. However, a phrase negative keyword of ‘CRM jobs’ would not block this resequenced search term via phrase negative match. Refer to our <Link href="/resources/blog/google-ads-search-terms-clinics" className={articleLink}>search terms guide</Link> for an example negative match table and analysis.</p>
      </BlogSection>

      <BlogSection id="test-design" title={"How to effectively test match types"}>
        <ol className="list-decimal space-y-3 pl-6 marker:text-[#164E50]">
          <li><strong>Formulate a theory.</strong> For example, that broad match (tested with suitable Smart Bidding) may uncover further quality lead search demand at an affordable cost per quality lead.</li>
          <li><strong>Establish an appropriate test.</strong> This can be either an account test (if this is permissible) or clearly documented comparison testing. Running multiple campaigns can also introduce variables that hinder result analysis.</li>
          <li><strong>Ensure key factors are similar.</strong> Maintain uniformity in service, geography, website and conversion measurement and nurturing. Note any differing elements.</li>
          <li><strong>Pre-define business decision making and budgetary criteria.</strong> Include accepted cost per quality lead, business processing capability and stopping points. Avoid falsely attributing statistical significance to limited data.</li>
          <li><strong>Consider conversion timing.</strong> Compare groups of enquiries that qualify and advance at around the same pace. Do not contrast enquiry groups from one day with sales achievement from last month.</li>
          <li><strong>Assess value for money.</strong> Examine the numbers of quality leads, relevance of searches, media cost per quality lead (CPQL), prospects and customers. Continue with a broad match type only if the added value it provides justifies the associated costs and effort.</li>
        </ol>
      </BlogSection>

      <BlogSection id="quality-example" title={"Why a lower CPL may not be best?"}>
        <p>Below is a theoretical, not a client or predictive, comparison of two match types. Both utilise the same media budget of ₹20,000 and have identical qualification criteria and nurturing periods. Agency and software costs have been disregarded.</p>
        <BlogComparisonTable
          caption={"Theoretical match type testing data"}
          headers={["", "Narrow match", "Broader match"]}
          rows={[
            ["Media cost", "₹20,000", "₹20,000"],
            ["Valid Enquiries", "40", "80"],
            ["Quality Enquiries", "20", "16"],
            ["CPL (Media cost/valid enquiries)", "₹500", "₹250"],
            ["Qualification %", "50%", "20%"],
            ["CPQL (Media cost/quality enquiries)", "₹1,000", "₹1,250"],
          ]}
        />
        <ul className={articleList}>
          <li>Although the broader match type halves the cost per enquiry, it generates fewer quality leads and incurs a greater CPQL. The match type does not explain this. Further analysis of search terms, website relevance and conversion measurement is still necessary.</li>
          <li>Conversely, this may also arise. Again, the aim of testing is to establish this, rather than to pre-assume that broad or exact match will be most effective.</li>
          <li>If no quality enquiries are generated, then CPQL cannot be calculated. Explicitly state both media cost and zero quality enquiry figures.</li>
          <li>Bear in mind that CPQL does not wholly represent customer acquisition cost. See <Link href="/resources/blog/qualified-leads-vs-cost-per-lead-b2b" className={articleLink}>‘quality enquiry’ and ‘cost per lead’</Link> for definitions and cost considerations.</li>
        </ul>
      </BlogSection>

      <BlogSection id="google-vs-meta" title={"Is Google broad match equivalent to Meta’s broad targeting?"}>
        <h3>{"Google Search"}</h3>
        <p>Keyword match types determine what search terms can be covered by a Search ad.</p>
        <h3>{"Meta"}</h3>
        <p>Meta audience and delivery settings relate to who Meta’s platforms can seek to engage with.</p>
        <h3>{"Both require"}</h3>
        <ul className={articleList}>
          <li>Good service</li>
          <li>Effective conversion measurement</li>
          <li>Analysis of quality of leads.</li>
        </ul>
        <h3>{"Testing approaches differ"}</h3>
        <p>Do not directly transpose a strict ‘interests first’ approach to Search keywords. Similarly, do not assume that deselecting interests is analogous to switching to broad match.</p>
        <p>Refer to <Link href="/resources/blog/broad-vs-interest-targeting-meta-ads" className={articleLink}>‘audience targeting’</Link> on Meta for advice on audience types. Or, for information on selecting between Meta and Google Ads, see <Link href="/resources/blog/meta-ads-vs-google-ads-b2b-india" className={articleLink}>‘Meta Ads versus Google Ads’</Link>. Our <Link href="/services/google-ads" className={articleLink}>Google Ads services</Link> link match types to websites, analyse conversions and advise on nurturing.</p>
      </BlogSection>

      <BlogSection id="faqs" title={"FAQs"}>
        <FAQ faqs={faqs} />
      </BlogSection>

      <BlogSection id="sources" title={"References and additional resources"}>
        <p>Reference material underpins Google’s guidelines and product information. Editorial resources provide testing advice. Examples are theoretical. Always verify features and costs prior to buying or deploying solutions.</p>
        <SourceList sources={sources} />
      </BlogSection>
    </BlogArticle>
  );
}
