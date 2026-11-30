import type { Metadata } from "next";
import Link from "next/link";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { BlogComparisonTable } from "@/components/BlogComparisonTable";
import { Cite, SourceList } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/good-leads-but-no-sales";
const title = "Good leads but no sales";
const description =
  "Investigate where good quality leads are not converting. Review the sales pathway, including communication, appointments, proposals and sales. Investigate and document the issue, and allocate responsibility for implementing a solution. Consider the sales cycle.";
const published = "2026-10-19";
const updated = "2026-11-30";
export const metadata: Metadata = pageMetadata({ title, description, path });

const contents = [
  { id: "qualified-definition", label: "Defining good quality leads" },
  { id: "funnel-diagnosis", label: "Identifying where good quality leads are not converting" },
  { id: "contact-and-response", label: "Is there a good response to leads?" },
  { id: "meetings-and-offer", label: "Leads are responding but are not converting – why?" },
  { id: "worked-funnel", label: "How to analyse conversion rates whilst investigating issues" },
  { id: "crm-fields", label: "What information should be logged in CRM for leads?" },
  { id: "first-fix", label: "What should be investigated initially if good leads are not converting?" },
  { id: "faqs", label: "Frequently asked questions" },
  { id: "sources", label: "References" },
];

const faqs = [
  {
    question: "I am receiving good leads but no sales – why?",
    answer:
      "Good leads may not be properly qualified. Alternatively, there could be an issue with communications, appointments, analysis or sales. Trace a lead group through the pathway. Analyse communications and bear in mind the sales cycle to establish the root cause.",
  },
  {
    question: "Should I amend my advertising if leads are not converting?",
    answer:
      "Revise advertising if there is evidence of inappropriate traffic, incorrect advertising promise or if leads are not properly qualified. Where good quality leads are not progressing beyond the communication stage, also investigate and act upon the relevant sales or follow-up issue. Do not solely base decisions on a low CPL or subjective sales team views.",
  },
  {
    question: "What would constitute a good qualified lead to customer conversion rate?",
    answer:
      "As this differs according to both the offering and sales processes, firstly define good quality leads. Then analyse using the same timescale. Compare more mature groups of leads in similar deal value, channels and qualification status.",
  },
  {
    question: "How do I analyse my close rate?",
    answer:
      "Establish a denominator. The proposal close rate is the number of customers obtained divided by the number of proposals. Qualified lead to customer rate is customers obtained divided by qualified leads. Again, analyse the same group of leads over the same timescale. Provide details of outstanding leads to avoid erroneously analysing recently generated opportunities as losses.",
  },
  {
    question: "Can sales issues be resolved through WhatsApp automation?",
    answer:
      "WhatsApp can be used to automatically respond to leads. It can also facilitate planned follow-up and appointment arrangements. However, it cannot assess proposal suitability or resolve all sales concerns. Always gain correct opt-in permissions. Respect opt-out requirements. Monitor communications, appointments and customer results.",
  },
];

const sources = [
  { label: "HubSpot Knowledge Base: Contact and company lifecycle stages", href: "https://knowledge.hubspot.com/records/use-lifecycle-stages" },
  { label: "Google Ads Help: Qualified leads and converted leads", href: "https://support.google.com/google-ads/answer/11459091?hl=en" },
  { label: "WhatsApp Business Messaging Policy", href: "https://business.whatsapp.com/policy" },
];

const articleLink = "font-medium text-[#164E50] underline decoration-[#CDEECD] underline-offset-4 transition hover:text-[#103D3F]";
const articleList = "list-disc space-y-3 pl-6 marker:text-[#164E50]";

export default function ArticlePage() {
  return (
    <BlogArticle
      path={path}
      title={title}
      description={description}
      category="Lead quality"
      published={published}
      updated={updated}
      summary={"Investigate if leads are properly qualified and analyse a group to trace their sales journey. Identify at which point in the pathway the sale is not being made. Then document and allocate responsibility for solving the issue. Consider the sales cycle when analysing recent leads."}
      contents={contents}
      faqs={faqs}
      labels={{
        quickAnswer: "Key points",
        exploreGuide: "Read more",
        contents: "below",
        byline: {
          author: "Radhesh Agrawal",
          role: "Founder - Done For You",
          publishedLabel: "Published on",
          publishedDate: "19th October 2026",
        },
      }}
      ctaTitle="Find where your leads stop moving towards a sale"
      ctaText="Bring a campaign report and a sample of anonymised CRM stages and lost reasons. DFY can help connect lead quality, follow-up and sales outcomes so your next change addresses the observed problem."
    >
      <BlogSection id={contents[0].id} title={contents[0].label}>
        <p>Whilst a person may have a valid telephone number and express interest in the service offered, this does not necessarily mean they are sales-ready. Marketing and sales should both apply the same lead qualification criteria. Good quality leads should show that they:</p>
        <ul className={articleList}>
          <li>Are an appropriate customer (for example in terms of sector, area, company size and/or service requirements).</li>
          <li>Have a defined issue or desired result that can be addressed.</li>
          <li>And understand sufficient business information in order to progress at this sales stage.</li>
        </ul>
        <ul className={articleList}>
          <li>Information regarding the lead’s qualification, plus any gaps in knowledge and onward action is also documented in CRM.</li>
          <li>Allocate specific statuses for ‘yet to communicate with’, ‘sales ready’ and ‘not an appropriate customer’.</li>
          <li>Lead qualification must be evidenced. Those that have not been communicated with have not had proper sales qualification undertaken.</li>
        </ul>
        <p>Like <Cite href={sources[0].href}>HubSpot</Cite>, leads, qualified leads, opportunities and customers can all be categorised. Adapt these categories for your business. Ensure that all involved understand what each category signifies.</p>
        <p>If there are differing interpretations of these, initially analyse <Link className={articleLink} href="/resources/blog/qualified-leads-vs-cost-per-lead-b2b">CPL and cost per qualified lead</Link>. Solving this analysis issue should precede attributing failure to sales or advertising.</p>
      </BlogSection>

      <BlogSection id={contents[1].id} title={contents[1].label}>
        <ul className={articleList}>
          <li>Analyse a group of leads generated within a particular lead generation period. Ensure that there is an appropriate timescale for follow-up.</li>
          <li>Ensure that recently acquired customers are not analysed alongside leads generated by a vastly older campaign.</li>
          <li>Log the number of leads and the date they were at each pathway stage. This will help to identify where progression is not occurring.</li>
        </ul>
        <BlogComparisonTable
          caption="Issue / action to investigate"
          headers={["Impact", "Initial investigation area", "Responsible for action"]}
          rows={[
            ["Low quality communications", "Communication, contact details, opt-in status and response", "Marketing operations and sales"],
            ["Good communications but poor quality leads", "Qualification, advertising promise and appropriateness", "Marketing and sales"],
            ["Good quality leads but poor appointments", "Definition of action required, appointment arrangement and value perception", "Sales"],
            ["Appointments arranged but not attended", "Appointment confirmation, reconfirmation, timing and readjustment", "Sales or appointments team"],
            ["Appointments held but poor quality proposals", "Analysis, requirement, decision making and proposal appropriateness", "Sales and service owner"],
            ["Proposals issued but poor quality sales", "Definition, pricing, evidence, procurement process, competition and timing", "Sales and business leadership"],
          ]}
        />
        <p>Note that this table provides an investigative structure only. Investigate relevant communications and deal notes prior to altering processes. Poor appointment levels may indicate poor definition of action or that leads were over-qualified.</p>
      </BlogSection>

      <BlogSection id={contents[2].id} title={contents[2].label}>
        <ul className={articleList}>
          <li>Ensure that leads are being communicated with in the correct person and that source is logged in CRM.</li>
          <li>Confirm that responses refer to the relevant service. Although speed is important, generic replies can lack relevance.</li>
          <li>Investigate issues with CRM integration. Ensure that there are no duplicate lead entries and that leads are correctly allocated.</li>
        </ul>
        <h3>Investigate communications and ownership</h3>
        <p>Follow-up a sample of leads back through to CRM, beginning with the initial form or phone lead.</p>
        <p>Log:</p>
        <ul className={articleList}>
          <li>Date of receipt</li>
          <li>Lead owner</li>
          <li>First attempt to communicate with lead</li>
        </ul>
        <p>Differentiate between automatic responses and real communications.</p>
        <h3>Define action for follow-up</h3>
        <ul className={articleList}>
          <li>Establish clear, achievable response expectations for operatives working during trading hours.</li>
          <li>Allocate responsibility for managing phone calls not answered and leads for which there has been no response.</li>
          <li>Follow defined communication methods. Obey opt-out requirements. Where a lead responds or arranges an appointment, alter follow-up actions accordingly.</li>
        </ul>
        <p><Cite href={sources[2].href}>WhatsApp Business Messaging</Cite> must be used with opt-in and with respect for opt-out provisions. There are also guidelines for WhatsApp Platform use including templates and customer service hours. The <Link className={articleLink} href="/resources/blog/whatsapp-lead-nurture-service-businesses">WhatsApp nurturing guide</Link> demonstrates how nurturing can be appropriately integrated within communications. However, increased numbers of messages does not necessarily improve sales performance.</p>
      </BlogSection>

      <BlogSection id={contents[3].id} title="Leads are responding but are not converting">
        <h3>Pre-appointment</h3>
        <ul className={articleList}>
          <li>Define the appointment’s aim, agenda and duration.</li>
          <li>Inform the buyer who else will attend and provide easy rebooking facilities.</li>
          <li>Confirm a lead’s motivation to attend. Sometimes calendar appointments are not strongly endorsed where there is a lack of understanding of subsequent action.</li>
        </ul>
        <h3>Analysis</h3>
        <ul className={articleList}>
          <li>Ascertain why a lead enquired. Establish what attempts have been previously made to resolve their issue and what should now change.</li>
          <li>Investigate how a lead will assess a proposal and who will make decisions.</li>
          <li>Only after analysis should a detailed quotation be provided, having first established scope.</li>
        </ul>
        <h3>Post-proposal</h3>
        <p>Log specific reasons for non-conversion. These may include:</p>
        <ul className={articleList}>
          <li>Inappropriate scope</li>
          <li>Unauthorised budget</li>
          <li>Altered timing</li>
          <li>Alternative solution chosen</li>
          <li>No decision reached</li>
        </ul>
        <p>Log ‘unknown’ where evidence is lacking.</p>
        <ul className={articleList}>
          <li>Do not automatically assume that high pricing was the cause of non-conversion.</li>
          <li>If leads repeatedly decline a promise, scope or pricing, assess whether the offer is in line with the requirements of good quality leads.</li>
          <li>If good quality leads lack immediate sales timing, consider them as nurturing leads.</li>
        </ul>
        <p>Marketing and sales should jointly analyse which of these issues is supported by evidence. This should inform any alterations to advertising and follow-up.</p>
      </BlogSection>

      <BlogSection id={contents[4].id} title={contents[4].label}>
        <p>Below is an exemplar analysis of 100 unique leads analysed over an agreed sales timescale. Within this example, there are no outstanding pathway stages. As with all examples, these are for illustration only and are not DFY results or conversion best practice indicators.</p>
        <BlogComparisonTable
          caption="Example pathway – always show denominators"
          headers={["Pathway stage", "Number of leads", "Conversion rate"]}
          rows={[
            ["Unique leads", "100", "Initial group"],
            ["Two-way communications", "70", "Contact rate = 70/100 = 70%"],
            ["Sales qualified leads", "40", "Qualified leads from those contacted = 40/70 = 57.1%. Qualified leads from all leads = 40/100 = 40%"],
            ["Appointments arranged", "20", "Qualified leads resulting in appointments = 20/40 = 50%"],
            ["Appointments attended", "12", "Appointment attendance rate = 12/20 = 60%"],
            ["Proposals issued", "8", "Proposals issued from appointments attended = 8/12 = 66.7%"],
            ["Customers obtained", "2", "Customers obtained from proposals = 2/8 = 25%. Customers obtained from qualified leads = 2/40 = 5%"],
          ]}
        />
        <p>Assume that media expenditure for this group of 100 leads was a hypothetical ₹40,000.</p>
        <ul className={articleList}>
          <li>CPL = ₹40,000 / 100 leads = ₹400.</li>
          <li>CPQL = ₹40,000 / 40 qualified leads = ₹1,000.</li>
          <li>Media expenditure per customer obtained = ₹40,000 / 2 customers = ₹20,000.</li>
        </ul>
        <p>This does not include costs for agencies, media production, software and sales. Therefore it does not fully represent CAC.</p>
        <ul className={articleList}>
          <li>Where there are no customers, state the expenditure level, plus zero customer obtains and remaining leads.</li>
          <li>Avoid displaying a per-customer cost where there are no customers.</li>
          <li>Detail outstanding leads. Bear in mind that conversion may not be instant. Compare an active group with a more mature one.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[5].id} title="Information to log in CRM for leads">
        <p>Maintain a concise logging structure so that team members can easily explain progression. Compared to a large CRM database, a streamlined process with accurate logging is more valuable.</p>
        <ul className={articleList}>
          <li>Lead source, campaign and generation date. Include a unique identifier for each lead.</li>
          <li>Lead owner, initial communication attempt, successful communication date and planned action date.</li>
          <li>Lead qualification status, reason for qualification and areas for development.</li>
          <li>Dates for appointments arrangement and attendance (where relevant).</li>
          <li>Proposal date, value and anticipated decision date.</li>
          <li>Customer obtain, loss or outstanding status. Log a documented reason for obtain/loss and the date on which this occurred.</li>
        </ul>
        <p>Ensure pathway stage categorisations are uniform for like campaigns.</p>
        <p><Cite href={sources[1].href}>Google Ads allows setting objectives for qualified and converted leads</Cite> and offline results can be analysed.</p>
        <p>Only send authorised information via suitable CRM integration. Before employing this information to inform media bidding, check that data is correctly aligned, that there are no duplicates and that full coverage is achieved.</p>
        <p>Refer to the <Link className={articleLink} href="/resources/blog/crm-tracking-setup-for-service-businesses">CRM logging guidance</Link> for details of logging. For enhanced advertising insights, see <Link className={articleLink} href="/resources/blog/crm-based-optimization-meta-ads-b2b">using Meta Ads for optimisation based on CRM data</Link>.</p>
      </BlogSection>

      <BlogSection id={contents[6].id} title={contents[6].label}>
        <ol className="list-decimal space-y-3 pl-6">
          <li>Establish a common lead qualification standard and jointly analyse a sample. Amend lead status where evidence is lacking.</li>
          <li>Identify the first pathway stage at which there is either a significant or delayed issue. Analyse actual communications and communications logs.</li>
          <li>Allocating specific responsibility for action (for example, for re-directing leads or refining appointment confirmation) will enable solutions to be implemented.</li>
          <li>Continuously monitor a subsequent similar group using identical pathway stage categorisations. Ensure that there is sufficient time for progression.</li>
        </ol>
        <p>Subsequent customer results should also be analysed. Do not conclude that improved contact or appointment levels represent total success. Avoid basing decisions purely on a low CPL. Likewise, do not cease a campaign merely because recently received leads have not yet completed a lengthy sales cycle. Again, utilise the same evidence to analyse <Link className={articleLink} href="/services/crm-tracking-nurture">CRM, follow-up procedures</Link> and <Link className={articleLink} href="/lead-quality-improvement">lead quality</Link>.</p>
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
