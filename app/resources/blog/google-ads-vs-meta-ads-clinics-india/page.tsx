import type { Metadata } from "next";
import Link from "next/link";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { BlogComparisonTable } from "@/components/BlogComparisonTable";
import { Cite, SourceList } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/google-ads-vs-meta-ads-clinics-india";
const title = "Google Ads vs Meta Ads for Clinics in India: Which Should You Start With?";
const description =
  "For Indian clinics, which advertising channel should be analysed? Consider search intent, search terms, online booking and face-to-face consultation. Compare Google Search and Meta advertising.";
const published = "2026-10-19";
const updated = "2026-11-30";
export const metadata: Metadata = pageMetadata({ title: "Google Ads vs Meta Ads for Clinics in India", description, path });

const contents = [
  { id: "channel-choice", label: "Which advertising channel should be analysed?" },
  { id: "patient-intent", label: "How does Google and Meta differ by search intent?" },
  { id: "google-lead-forms", label: "Can clinics use Google’s lead form functionality?" },
  { id: "calls-and-booking-pages", label: "How should online booking and call functionality interact?" },
  { id: "search-terms", label: "What search terms should be targeted?" },
  { id: "clinic-conversion", label: "How should online booking page conversion and consultation suitability be analysed?" },
  { id: "clinic-test", label: "How should a clinic analyse its initial chosen advertising channel?" },
  { id: "faqs", label: "FAQs" },
  { id: "sources", label: "References and additional information" },
];

const faqs = [
  {
    question: "Is Google Ads always the superior advertising channel for clinics?",
    answer:
      "No. Google Search is worth assessing when relevant local appointment demand exists. Meta may help introduce a clinic or explain a service. Compare suitable enquiries, bookings and attended consultations under consistent measurement, rather than choosing a platform by raw lead volume.",
  },
  {
    question: "Can clinics use Google lead form functionality?",
    answer:
      "Google’s lead-form requirements disallow advertisements for healthcare-related content. A clinic advertising healthcare should not plan around Google-hosted lead form assets. A booking form on the clinic’s own website is a different mechanism and still needs an appropriate data and policy review.",
  },
  {
    question: "Should clinics still produce pure call advertising?",
    answer:
      "Use responsive Search ads with call assets for a new plan. Google’s timetable removed creation of new call-only ads in February 2026 and schedules existing call-only ads to stop receiving impressions in February 2027.",
  },
  {
    question: "What is an appropriate level of online booking page conversion?",
    answer:
      "There is no single rate that establishes success for every clinic. Define the conversion, compare similar traffic and track suitable enquiries, bookings and attendance. A higher form conversion rate is useful only when the resulting appointments also meet the clinic’s goals.",
  },
  {
    question: "Should clinics simultaneously run Google and Meta advertising?",
    answer:
      "It can, if the budget, creative, tracking and reception capacity support both. With a limited test budget, a focused service and one channel may make the results easier to interpret. Add another channel when there is a clear reason and a way to evaluate it.",
  },
];

const sources = [
  { label: "Google Advertising Policies – Lead form", href: "https://support.google.com/adspolicy/answer/9472930?hl=en" },
  { label: "Google Ads Help – Moving from call ads to call assets", href: "https://support.google.com/google-ads/answer/16619010" },
  { label: "Google Ads Help – Understanding the search terms report", href: "https://support.google.com/google-ads/answer/2472708?hl=en-GB" },
  { label: "Google Advertising Policies – Health in personalisation", href: "https://support.google.com/adspolicy/answer/143465?hl=en" },
];

const articleLink = "font-medium text-[#164E50] underline decoration-[#CDEECD] underline-offset-4 transition hover:text-[#103D3F]";
const articleList = "list-disc space-y-3 pl-6 marker:text-[#164E50]";

export default function ArticlePage() {
  return (
    <BlogArticle
      path={path}
      title={title}
      description={description}
      category="Marketing"
      published={published}
      updated={updated}
      summary={"If patients search for clinics to book appointments, then Google Search is often a good initial channel. Meta can raise clinic or service awareness. Analyse based on search terms, face-to-face consultation and cost-per-acquisition. Healthcare related clinics cannot use Google’s lead form functionality. Instead, utilise an online booking system and Search ads containing call functionality."}
      contents={contents}
      faqs={faqs}
      labels={{
        quickAnswer: "Quick advice",
        contents: "Below",
        exploreGuide: "Download this guide",
        byline: {
          author: "Radhesh Agrawal",
          role: "Founder – Done For You",
          publishedLabel: "",
          publishedDate: "Oct 19 2026",
        },
      }}
      guideDownloadHref="/downloads/google-ads-vs-meta-ads-clinics-india.txt"
      ctaTitle="Find the weak link in your clinic’s appointment journey"
      ctaText="Bring your campaign reports, booking page and enquiry-to-appointment numbers. DFY can review channel choice, search intent, page friction and front-desk follow-up with your team."
    >
      <BlogSection id={contents[0].id} title={contents[0].label}>
        <ul className={articleList}>
          <li>Analyse the desired consultation/outcome.</li>
          <li>Analyse and ascertain the clinic’s viable geographical service area.</li>
          <li>Investigate whether or not the required service is already being searched for. There will be differing strategies when a local dental practice manages appointment calls and when a clinic launches a service that is currently not well known.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[1].id} title={contents[1].label}>
        <h3>Google Search – reply to search for a service/booking.</h3>
        <p>Include reference to the service type and location (for example “dental clinic in Baner”) in the Search ad to ensure relevance. Clearly present appointment availability, location and consultancy charge.</p>
        <p>Whilst an individual may search for your service, this does not necessarily mean that they are able, willing and/or require to receive the clinic’s service – this has to be verified.</p>
        <h3>Meta – encourage consideration of the clinic/service.</h3>
        <p>Describe the physician/s, location and booking procedure. Ensure that accurate information and provenance is presented and that image usage is authorised.</p>
        <p>Analysis of Meta advertising for awareness differs from that for enquiry. As previously identified, the desired subsequent action is also different.</p>
        <p>Health is a particular area to consider when defining target audiences and analysing data. <Cite href={sources[3].href}>Google has specific rules about personalising advertising for health-related topics</Cite>. Investigate the relevant service and advertising platform guidelines to analyse audiences and analyse data. Previous clinic attendance is not a blanket authorisation to target audiences relating to health.</p>
      </BlogSection>

      <BlogSection id={contents[2].id} title={contents[2].label}>
        <p>No. <Cite href={sources[0].href}>As healthcare related advertising is prohibited</Cite>, we would not implement an initial Google lead form strategy for a clinic wishing to advertise within this sector.</p>
        <ul className={articleList}>
          <li>Utilise a clinic’s online booking form as a means of requesting appointments. Again, observe advertising and data protection guidelines. Only ask for essential details to enable contact with a patient.</li>
          <li>Ensure that the clinic has the right clinical procedures in place for receiving patients. An online booking form and Google lead form are distinct.</li>
        </ul>
        <p>Google’s lead form functionality for non-healthcare related businesses is a different matter and should not be taken as an indication that this is permitted for healthcare related clinics.</p>
      </BlogSection>

      <BlogSection id={contents[3].id} title={contents[3].label}>
        <h3>Ensure that call functionality corresponds to reception availability.</h3>
        <p><Cite href={sources[1].href}>Google is phasing out pure call advertising</Cite>. New pure call advertising is no longer able to be created from February 2026. Existing pure call advertising will also cease to be shown from February 2027. Formulate a strategy to reflect this change.</p>
        <ul className={articleList}>
          <li>Ensure that the telephone number used enables contact with those managing bookings.</li>
          <li>Clearly state clinic contact times and establish a policy for re-contacting patients who miss calls.</li>
          <li>Record if a booking was made as a consequence of a call. Simply clicking a call button does not confirm that someone actually engaged with or booked via a call.</li>
        </ul>
        <h3>Provide sufficient information on the online booking page.</h3>
        <ul className={articleList}>
          <li>Ensure that the page relates to the service and location promoted.</li>
          <li>Display verifiable information regarding physicians, clinic location, hours and the consultation process.</li>
          <li>Detail consultancy charges where possible (ensuring that these are correct). Avoid making unproven statements regarding therapy charges.</li>
          <li>Ensure that the online booking and call functionality is optimised for small screens.</li>
          <li>Clarify if an online booking form submission is automatically accepted or if re-contact is required.</li>
        </ul>
        <p>Analysing online booking form submissions is preferable to analysing individual button clicks as a source of leads. Refer to the <Link className={articleLink} href="/resources/blog/landing-page-conversion-rate-service-businesses">online booking page conversion guide</Link> to analyse online booking page performance and lead quality.</p>
      </BlogSection>

      <BlogSection id={contents[4].id} title={contents[4].label}>
        <p>Whilst it is important to analyse the keywords you have targeted, also analyse actual search terms which resulted in advertising display. <Cite href={sources[2].href}>Google provides a search terms report</Cite> which shows the difference between a search term and keyword. This can assist in analysing inappropriate searches. For privacy reasons, some low volume searches are not displayed.</p>
        <BlogComparisonTable
          caption="Examples of dental search terms and analysis of their relevance"
          headers={["Search term", "Area for analysis", "Steps you may take"]}
          rows={[
            ["Dental clinic near me", "Location and appointment availability", "Ensure that advertising and online booking page relate to the appropriate clinic"],
            ["Dentist jobs Pune", "Pursuit of employment", "Do not target these searches if running an advertising campaign for patient acquisition"],
            ["Dental course fees", "Training", "Do not target these searches if the clinic does not provide training"],
            ["Dental implant cost Pune", "Information gathering potentially preceding a booking", "Detail the consultancy process and analyse subsequent consultations"],
            ["Emergency dentist Pune", "Immediate requirement and availability", "Only advertise if the clinic is able to manage such situations"],
          ]}
        />
        <ul className={articleList}>
          <li>After analysis of search terms, assess their relevance by examining the service offered and resultant searches. Remove inappropriate search terms accordingly.</li>
          <li>Before widening a clinic’s geographical service area, analyse whether the additional locations are relevant. Do not implement a blanket approach to removing search terms – analyse results instead.</li>
          <li>Constrain analysis to relevant search terms. Again, do not implement a blanket removal approach.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[5].id} title={contents[5].label}>
        <p>Establish a uniform understanding of what constitutes a website visit. Track searches through to online booking and then to face-to-face consultation. Online booking page conversion is useful as it shows how effectively relevant website visitors are engaging in actions. Its importance will depend on what action is taken.</p>
        <BlogComparisonTable
          caption="Example clinic conversion funnel (purely for analytical purposes)"
          headers={["Stage/Metric", "Example figure", "Analysis"]}
          rows={[
            ["Website visits for advertising campaign", "1,000", "Website visits during a defined acquisition period."],
            ["Unique valid search enquiries for campaign", "80", "Unique search enquiries for members of this group."],
            ["Online booking page conversion", "8%", "80 search enquiries / 1,000 website visits"],
            ["Bookings", "40", "40 bookings / 80 search enquiries = 50%"],
            ["Consultations", "30", "30 consultations / 40 bookings = 75%"],
            ["Cost per consultation (advertising related)", "₹2,000", "₹60,000 advertising campaign cost / 30 consultations"],
          ]}
        />
        <ul className={articleList}>
          <li>Please note that the figures above are for analytical purposes only and are not representative of a real clinic.</li>
          <li>The figure of ₹2,000 does not include agency, production, software, reception and taxation costs – it purely reflects the advertising cost per consultation.</li>
          <li>Website visitation does not demonstrate that patients are fit for, or even willing to receive, the clinic’s service. Nor does it show whether patients are prepared to pay for such service. Therefore, this is not a complete analysis of the true cost of patient acquisition.</li>
        </ul>
        <ul className={articleList}>
          <li>Combine call and online booking enquiry tracking so that individuals utilising both are recognised as one search enquiry.</li>
          <li>Ensure that both call and online booking pages have equivalent consultation attendance analysis periods.</li>
          <li>If no consultations were attended, then enter a figure of zero and analyse the advertising cost. An acquisition cost figure of zero would be misleading.</li>
        </ul>
        <ul className={articleList}>
          <li>Maintain separation between patient data and advertising analysis.</li>
          <li>Avoid including patient symptoms, diagnosis and other patient sensitive information in analysis events, website addresses and advertising audience targeting.</li>
          <li>Confirm that proposed shared analysis is permitted prior to implementation.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[6].id} title="How should a clinic analyse its initial advertising channel?">
        <ol className="list-decimal space-y-3 pl-6">
          <li>Analyse one service, geographical area and outcome. Confirm that the service, messaging and advertising type are all appropriate.</li>
          <li>Establish who will manage calls and online booking and the re-contact procedure.</li>
          <li>Formulate an affordable analysis budget. Prior to expenditure, confirm that the online booking form, mobile-optimised website and analysis are all in order.</li>
          <li>Analyse search term relevance, search enquiries, online bookings and consultation attendance. Maintain uniformity in lead groups and cost analysis.</li>
          <li>Address the most significant issue identified before introducing a second advertising channel. Further channels can then be added, provided there is supporting analysis and the clinic has the capacity to do so.</li>
        </ol>
        <ul className={articleList}>
          <li>Appropriate searches but low enquiry levels: analyse the online booking page.</li>
          <li>Bookings but poor consultation attendance: analyse the booking confirmation and reception re-contact procedures.</li>
          <li>Inappropriate search terms: refine advertising search intent. Then re-draft the online booking page as necessary.</li>
        </ul>
        <p>DFY’s <Link className={articleLink} href="/services/clinic-lead-generation">clinic lead generation offering</Link> analyses advertising, online booking pages and re-contact as part of one process. Within this, <Link className={articleLink} href="/services/google-ads">Google Ads</Link> and <Link className={articleLink} href="/services/meta-ads">Meta Ads management</Link> are two options for analysing advertising channels within the general appointment lifecycle.</p>
      </BlogSection>

      <BlogSection id={contents[7].id} title={contents[7].label}>
        <FAQ faqs={faqs} />
      </BlogSection>

      <BlogSection id={contents[8].id} title={contents[8].label}>
        <p>The references explain advertising guidelines and analysis principles. The analysis approaches set out represent editorial advice. Figures provided are for analytical purposes only and are not representative of real-world situations.</p>
        <SourceList sources={sources} />
      </BlogSection>
    </BlogArticle>
  );
}
