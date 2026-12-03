import type { Metadata } from "next";
import Link from "next/link";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { BlogComparisonTable } from "@/components/BlogComparisonTable";
import { Cite, SourceList } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/whatsapp-business-api-tools-india";
const title = "Top 10 WhatsApp Business API follow-up tools (India)";
const description = "Select from WhatsApp Business API platforms which offer team inbox, no code, multi-channel and/or developer-led solutions. Consider the costs of subscriptions, users, automation, and messaging. Trial tools and ensure they can capture consents, update a CRM and manage unsubscribing – as well as handover to a member of staff. However, no provider can guarantee improved sales or compliance.";
const published = "2026-10-19";

export const metadata: Metadata = pageMetadata({ title, description, path });

const contents = [
  { id: "choose-a-tool", label: "What sort of WhatsApp platform should you select?" },
  { id: "comparison-method", label: "How were the 10 tools analysed?" },
  { id: "tool-comparison", label: "Summary analysis of the 10 tools" },
  { id: "wati", label: "1. Wati – team inbox and no code follow-up" },
  { id: "aisensy", label: "2. AiSensy – WhatsApp marketing and chatbot follow-up" },
  { id: "interakt", label: "3. Interakt – team and multi-channel follow-up" },
  { id: "gallabox", label: "4. Gallabox – team inbox, drip and CRM automated follow-up" },
  { id: "doubletick", label: "5. DoubleTick – team sales inbox and mobile follow-up" },
  { id: "respond-io", label: "6. respond.io – multi-channel team inbox and workflow" },
  { id: "gupshup", label: "7. Gupshup – messaging APIs and multi-channel engagement" },
  { id: "twilio", label: "8. Twilio – developer-led WhatsApp messaging" },
  { id: "infobip", label: "9. Infobip – multi-channel business messaging" },
  { id: "360dialog", label: "10. 360dialog – WhatsApp API with optional platform(s)" },
  { id: "total-cost", label: "How to analyse the total monthly cost" },
  { id: "permission-handoff", label: "What should a good follow-up process include?" },
  { id: "pilot-checklist", label: "How to trial a tool" },
  { id: "faqs", label: "FAQs" },
  { id: "sources", label: "References and further information" },
];

const comparisonRows = [
  ["Wati", "Team inbox, WhatsApp marketing and no code follow-up", "Users, automation, AI and API/webhook functionality"],
  ["AiSensy", "WhatsApp marketing, chatbots and AI agents", "Subscription and messaging credits; plus, chatbot functionality (an add-on) – for example, 5 chatbots for a monthly subscription cost of ₹2,500, or ₹2,250 for an annual subscription."],
  ["Interakt", "Team and multi-channel follow-up", "Automation subscription level; user roles; and (if relevant) additional sales CRM functionality"],
  ["Gallabox", "Team inbox, drip follow-up and CRM automated follow-up", "Users; AI credits; and integration subscription level"],
  ["DoubleTick", "Team sales inbox and mobile follow-up", "Quoted process cost; allocation functionality; and CRM integration"],
  ["respond.io", "Multi-channel team inbox Workflow orchestration", "Monthly active contacts; users; automation and webhook subscription level"],
  ["Gupshup", "Messaging APIs and multi-channel engagement", "Separate API and/or multi-channel engagement platform functionality. Plus, routing costs."],
  ["Twilio", "Developer-led WhatsApp messaging", "API usage; channel costs; engineering; and inbox costs."],
  ["Infobip", "Multi-channel messaging and enterprise workflows", "Channel usage. Plus, application and implementation functionality."],
  ["360dialog", "WhatsApp API functionality and optional platform(s)", "Per-number subscription cost. Plus, messaging costs. And, inbox and workflow functionality."],
];

const faqs = [
  {
    question: "Which WhatsApp Business API tool is most appropriate for a small Indian business?",
    answer: "There is no definitive answer. Firstly analyse your team’s requirements for inbox, allocation, automation and CRM functionality. Then compare total costs for the relevant subscription. A small, manually operated business may not yet require API functionality.",
  },
  {
    question: "Are WhatsApp API tools free to use once software has been purchased?",
    answer: "Not necessarily. Besides subscription, user, automation and supplier costs, there may also be Meta messaging costs. Calculate overall costs using current rate cards and analysing likely messaging profiles. And, obtain a quotation from a supplier.",
  },
  {
    question: "Is Twilio equivalent to a team inbox?",
    answer: "Twilio’s WhatsApp APIs facilitate programmable messaging. Depending on requirements, a team inbox, routing, integration and/or monitoring may need to be developed or purchased to support a full sales process. This can then be analysed in relation to an off-the-shelf application.",
  },
  {
    question: "Can we message all phone numbers obtained via advertising?",
    answer: "A phone number does not automatically translate to WhatsApp marketing consent. Always log suitable consents. Where necessary, utilise approved templates. Adhere to opt-out protocols. And, comply with relevant regulations for both messages and your business sector.",
  },
  {
    question: "Can an automated WhatsApp chatbot be used for sales follow-up?",
    answer: "Whilst a chatbot can recognise leads and undertake particular activities, it still requires defined human handover procedures and accountability. Assess a tool based on contact success rates and qualified opportunity generation, not on the volume of automated responses.",
  },
  {
    question: "Did DFY practically test the 10 tools?",
    answer: "No. This article is based on an analysis of relevant supplier information, accessed on 19 October 2026. Again, note that this is not a performance analysis. Confirm precisely which subscription and integration are most appropriate by practically analysing a process.",
  },
];

const sources = [
  { label: "Wati – subscription and pricing", href: "https://www.wati.io/pricing/" },
  { label: "AiSensy – subscription and chatbot add-ons", href: "https://aisensy.com/pricing" },
  { label: "Interakt – subscription, roles and pricing", href: "https://www.interakt.shop/pricing/" },
  { label: "Gallabox – subscription, users and integration", href: "https://gallabox.com/pricing" },
  { label: "DoubleTick – product information", href: "https://doubletick.io/" },
  { label: "respond.io – subscription and contact-based pricing", href: "https://respond.io/pricing" },
  { label: "Gupshup – product and multi-channel engagement platform", href: "https://www.gupshup.ai/" },
  { label: "Twilio – WhatsApp messaging pricing", href: "https://www.twilio.com/en-us/whatsapp/pricing" },
  { label: "Infobip – WhatsApp Business Platform", href: "https://www.infobip.com/whatsapp-business" },
  { label: "360dialog – WhatsApp API and platform pricing", href: "https://360dialog.com/pricing" },
  { label: "WhatsApp – Business Messaging Policy", href: "https://business.whatsapp.com/policy" },
  { label: "WhatsApp – Business Platform pricing", href: "https://business.whatsapp.com/products/platform-pricing" },
  { label: "Gupshup – 2026 Cloud API marketing fee alert", href: "https://support.gupshup.io/hc/en-us/articles/53700207494169-Gupshup-fee-changes-to-Cloud-API-marketing-w-e-f-1st-Jan-2026" },
  { label: "DoubleTick – pricing and subscription queries", href: "https://doubletick.io/pricing" },
];

const reviewSubheadings = [
  "Functionality",
  "Process to analyse",
  "Cost analysis",
  "When to seek alternative tools",
];

const toolReviews = [
  {
    id: contents[3].id,
    title: "1. Wati – team inbox and no code follow-up",
    paragraphs: [
      "As well as team inbox functionality, Wati has marketing, chatbot and CRM/API integration facilities. This would therefore suit a sales team requiring an application, as opposed to just an API.",
      "Allocate a lead, add tags and, whilst maintaining context, hand a discussion thread on to a team member.",
      <>Review the number of users, plus additional user seats; automation, AI and API/webhook functionality. Further detail can be found on <Cite href={sources[0].href}>Wati’s pricing page</Cite>. It also provides its own messaging cost schedule.</>,
      "Should your integration and/or API requirements exceed those of the chosen subscription, analyse the upgrade and integration costs. Do not solely rely on basic subscription functionality.",
    ],
  },
  {
    id: contents[4].id,
    title: "2. AiSensy – WhatsApp marketing and chatbot follow-up",
    paragraphs: [
      "In addition to WhatsApp marketing and chatbot functionality, AiSensy has AI agent functionality. This would suit where marketing and discussion follow-up are key parts of your process.",
      "Using a consented lead, initiate suitable follow-up. Obtain non-sensitive qualifying data and then hand a discussion on to a member of staff.",
      <>Subscription and messaging credit costs are calculated separately. <Cite href={sources[1].href}>On the analysed page</Cite>, the chatbot construction facility is identified as an add-on, costing ₹2,500 a month for 5 chatbots (monthly subscription), or ₹2,250 (annual subscription). Again, this is not an overall cost figure for the platform and/or messaging.</>,
      "If your team requires highly bespoke CRM functionality, ensure the exact integration/webhook flow is correct prior to basing your choice purely on marketing functionality.",
    ],
  },
  {
    id: contents[5].id,
    title: "3. Interakt – team and multi-channel follow-up",
    paragraphs: [
      "Interakt includes team and multi-channel (WhatsApp and Instagram) follow-up, as well as differing automation functionality. This could be suitable for teams who wish to manage multi-channel communication as well as regular discussions.",
      "Allocate leads, define user roles and log upcoming follow-up within the sales team’s CRM.",
      <><Cite href={sources[2].href}>The analysed Growth subscription</Cite> costs ₹2,799 a month plus tax. Establish subscription commitment. Again, analyse messaging costs. And, ascertain whether sales-related user roles are an additional functionality. Different role types are noted on the page.</>,
      "If your business predominantly sells services, ensure that the selected subscription’s functionality is appropriate for your sales process. Avoid paying for unnecessary commerce functionality.",
    ],
  },
  {
    id: contents[6].id,
    title: "4. Gallabox – team inbox, drip follow-up and CRM automated follow-up",
    paragraphs: [
      "As well as team inbox and chatbot functionality, Gallabox facilitates drip follow-up and CRM integration at differing subscription levels. This would suit situations where drip and sales ownership are important.",
      "Qualify leads using a brief flow; update a CRM; and halt automated follow-up when a discussion is handed on to a member of staff.",
      <><Cite href={sources[3].href}>The analysed Essential subscription</Cite> is charged at ₹6,999 a quarter. It provides for 6 users and 2,000 AI credits a month. Additional user, credit and messaging functionality can affect cost. Always obtain an overall cost quotation.</>,
      "Should your team only require manual follow-up, a high-functionality subscription may unnecessarily increase both cost and process complexity. Ensure that this is not happening, even though it may not currently present a problem.",
    ],
  },
  {
    id: contents[7].id,
    title: "5. DoubleTick – team sales inbox and mobile follow-up",
    paragraphs: [
      <>Alongside team inbox functionality, DoubleTick has marketing and AI chatbot facilities. Computer and mobile access are also described on its <Cite href={sources[13].href}>publicly available pricing FAQ</Cite>.</>,
      "A member of staff in the field can be allocated a lead, respond to it and then pass a discussion back to desk-based colleagues. Ensure that ownership and thread history are correctly maintained.",
      <>Request a quotation for either the Starter or Pro subscription, specifying the number of users, bots and API/CRM functionality. Plus, messaging and on-boarding facilities. Unfortunately, a firm subscription cost was not available from the <Cite href={sources[13].href}>analysed public pricing information</Cite>.</>,
      "Should highly specific allocation and CRM update functionality be critical, require a trial on the quoted subscription. Merely stating that a platform provides team inbox functionality is insufficient.",
    ],
  },
  {
    id: contents[8].id,
    title: "6. respond.io – multi-channel team inbox and workflow",
    paragraphs: [
      <><Cite href="http://respond.io">respond.io</Cite> splits team inbox functionality from higher-level workflow and integration functionality. This would suit teams who manage multi-channel communication.</>,
      "Ensure that lead ownership is consistent across channels. Initiate appropriate follow-up and update the sales CRM without creating duplicate contacts.",
      <><Cite href={sources[5].href}>The analysed Growth subscription</Cite> incurs an annual charge of US$159. Costs are dependent on the number of monthly active contacts. User numbers should also be ascertained. HTTP workflow and webhook functionality is detailed under the Advanced subscription level.</>,
      "If a business operates predominantly via WhatsApp, then compare whether the added value of the wider platform and relevant subscription level is justified. As noted above, individual channel messaging costs still need analysing.",
    ],
  },
  {
    id: contents[9].id,
    title: "7. Gupshup – messaging APIs and multi-channel engagement",
    paragraphs: [
      "Gupshup outlines multi-channel engagement, marketing initiation and automated discussion functionality. Note the distinction between its self-serve API functionality and a multi-functional engagement platform implementation.",
      "Initiate a message from a CRM event. Receive a response and successfully pass on a discussion, ensuring that sufficient context is provided for your team.",
      <>Establish the exact product and routing functionality. <Cite href={sources[12].href}>Gupshup notes in 2026</Cite> that for Cloud API routing (outside of its MM Lite service), a 6% surcharge is applied to WhatsApp marketing costs. However, a generic historic API cost is not an overall cost figure.</>,
      "Should you require a fully integrated, off-the-shelf sales process, check that the quoted platform functionality encompasses this. Simply having API functionality does not automatically mean that a tool provides such a process.",
    ],
  },
  {
    id: contents[10].id,
    title: "8. Twilio – developer-led WhatsApp messaging",
    paragraphs: [
      "Twilio offers programmable WhatsApp messaging, with associated costs for usage. This would suit where developers need to embed messaging into existing products or businesses.",
      "Initiate messages from a CRM event; manage message delivery and responses; avoid duplication; and allow human handover.",
      <>As analysed, <Cite href={sources[7].href}>Twilio incurs a US$0.005 cost for each incoming or outgoing message</Cite>. Meta messaging costs will also apply. Additional costs will arise from engineering, hosting and monitoring. Plus, there may be application costs.</>,
      "Whereas you do not have in-house development control, an off-the-shelf inbox may be a more suitable initial option. Nevertheless, the Twilio API cost does not encompass an end-to-end sales process.",
    ],
  },
  {
    id: contents[11].id,
    title: "9. Infobip – multi-channel business messaging",
    paragraphs: [
      <>As part of a wider business messaging and engagement platform, <Cite href={sources[8].href}>Infobip also provides WhatsApp functionality</Cite>. This would suit organisations who manage more than one channel and/or team.</>,
      "Link a marketing or service event to a WhatsApp discussion and then pass this on to the relevant agent workspace, incorporating suitable CRM context.",
      "Analyse costs for channel usage; application licences; automation; implementation; and support. Also, ascertain whether inbox and workflow building functionality is included in the quoted package.",
      "For a small team with relatively uncomplicated WhatsApp follow-up requirements, compare alternative, less complex applications prior to selecting a highly functional implementation.",
    ],
  },
  {
    id: contents[12].id,
    title: "10. 360dialog – WhatsApp API with optional platform(s)",
    paragraphs: [
      "360dialog sets out WhatsApp API subscription options. In addition, it provides marketplace and further platform functionality. Rather than presuming that all subscriptions are either purely infrastructural or fully encompassing inbox functionality, compare precisely which package is most appropriate for you.",
      "Integrate your chosen inbox or system. Manage responses and confirm who is accountable for routing, support and integration maintenance.",
      <><Cite href={sources[9].href}>The analysed Regular API subscription</Cite> costs €49 per number a month. Again, Meta messaging costs will apply. The Premium package is a further package which includes inbox and workflow add-ons. Confirm precisely what is and is not encompassed by the quoted package, alongside relevant quotas and integration requirements.</>,
      "If you wish for one supplier to fully deliver your sales process ‘out of the box’, check that the quoted platform functionality does indeed do so. Merely having an API subscription for numbers does not automatically mean that a tool provides an appropriate fit.",
    ],
  },
];

const articleLink = "font-medium text-[#164E50] underline decoration-[#CDEECD] underline-offset-4 transition hover:text-[#103D3F]";
const articleList = "list-disc space-y-3 pl-6 marker:text-[#164E50]";

export default function ArticlePage() {
  return (
    <BlogArticle
      path={path}
      title={title}
      description={description}
      showDescription={false}
      category="Lead nurture"
      published={published}
      updated="2026-12-03"
      summary={description}
      contents={contents}
      faqs={faqs}
      labels={{ byline: null, quickAnswer: null, exploreGuide: "Read this guide" }}
      ctaTitle={null}
    >
      <BlogSection id={contents[0].id} title={"What sort of WhatsApp platform should you select?"}>
        <ul className={articleList}>
          <li><strong>Team inbox platform</strong> – where a single discussion thread, allocation and owner are needed. Select from Wati, AiSensy, Interakt, Gallabox and DoubleTick. Match to the relevant process.</li>
          <li><strong>Multi-channel platform</strong> – use <Cite href="http://respond.io">respond.io</Cite> if your staff manage multi-channel messaging and desire a unified environment for discussions.</li>
          <li><strong>Multi-functional engagement platform</strong> – consider Gupshup or Infobip if multi-team and/or multi-channel processes and messaging, and integration requirements exist.</li>
          <li><strong>Developer-led platform</strong> – consider Twilio and/or 360dialog if you have in-house development control and wish to integrate WhatsApp with existing systems. Investigate the inbox, workflow and (optional) platform functionality already provided or that needs to be developed.</li>
          <li><strong>Simple manual process</strong> – the WhatsApp Business App may suffice for a team until there is a requirement to implement an API, allocate discussions, and/or automate further. Do not necessarily select the most functionally rich option.</li>
        </ul>
        <p>The WhatsApp Business App, WhatsApp Business Platform and WhatsApp Business API are distinct components.Whilst the WhatsApp API enables messaging functionality, the software and related integrations dictate how your team engages with queries.</p>
      </BlogSection>

      <BlogSection id={contents[1].id} title={"How were the 10 tools analysed?"}>
        <p>Information was collated from the tools’ websites (accessed on 19 October 2026). Please note that this is an analytical, not a practical, analysis. Furthermore, this is not an indication of all the tools used by DFY.</p>
        <p>Analysis points included: discussion ownership; automation; CRM integration; ease of implementation; cost; and human handover facilities.</p>
        <p>Note: Functionality may differ depending on a tool’s subscription, geographical area, usage level and add-ons. Nor can it always be reliably confirmed that a tool will bi-directionally integrate with your specific CRM.</p>
        <p>Costs shown below are presented as originally stated and relate to either subscriptions or to a specific cost base. These are not overall cost figures. Always verify up-to-date information regarding user quotas, levels of usage, taxation, messaging costs and contractual conditions prior to purchasing.</p>
      </BlogSection>

      <BlogSection id={contents[2].id} title={"Summary analysis of the 10 tools"}>
        <BlogComparisonTable
          caption={"WhatsApp Business API platform analysis"}
          headers={["Platform", "Process to analyse", "Cost / functionality to analyse"]}
          rows={comparisonRows}
        />
        <p>Develop a shortlist utilising the above analyses. Then conduct the same follow-up process on each platform. Ideally, a platform demo should reflect your actual query process.</p>
      </BlogSection>

      {toolReviews.map(({ id, title, paragraphs }) => (
        <BlogSection key={id} id={id} title={title}>
          {paragraphs.map((copy, index) => (
            <div key={reviewSubheadings[index]} className="space-y-2">
              <h3>{reviewSubheadings[index]}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </BlogSection>
      ))}

      <BlogSection id={contents[13].id} title={"How to analyse the total monthly cost"}>
        <ul className={articleList}>
          <li><strong>Software</strong> – subscription, duration of subscription, user numbers, phone numbers, workspaces and bands of active contacts.</li>
          <li><strong>Automation</strong> – chatbot, AI, workflow, API and integration quotas.</li>
          <li><strong>Messaging</strong> – relevant Meta and/or channel messaging costs. <Cite href={sources[11].href}>WhatsApp publishes costs according to the market the message is being sent to, and the message type</Cite>. Always analyse current rate cards and check supplier contractual conditions to analyse likely messaging costs.</li>
          <li><strong>Implementation</strong> – CRM mapping; template creation; systems migration; and staff training and maintenance. Analyse initial and ongoing costs separately.</li>
          <li><strong>Commercial</strong> – taxation; currency exchange; minimum subscription period; renewal and termination procedures. And, whether unused credits expire.</li>
        </ul>
        <p className="rounded-xl border-l-4 border-[#88DE7B] bg-[#EEF8EE] px-5 py-4 text-base leading-7 text-[#164E50]">Example indicative monthly cost analysis (not taken from any supplier’s quotation): Software (₹4,000) + additional users (₹1,000) + automation (₹2,000) + messaging (₹3,000) + ongoing implementation support (₹2,000) = ₹12,000 pre-tax. Initial implementation costs would be in addition to this. Please again analyse your own messaging profile and obtain your own quotation.</p>
        <p>Although a basic subscription level may appear cost-effective, the correct integration and/or automation subscription level may increase overall costs. Request that suppliers analyse costs for the same team size, contact numbers and functionality.</p>
      </BlogSection>

      <BlogSection id={contents[14].id} title={"What should a good follow-up process include?"}>
        <p><Cite href={sources[10].href}>WhatsApp’s Business Messaging Policy</Cite> stipulates that messages must be sent with consent, utilise the right templates and contain a suitable human handover facility for automation. Software should enable your team to effectively execute a follow-up process. Purchasing a platform does not transfer accountability for this process to a supplier.</p>
        <h3>Consent</h3>
        <p>Log details of when, where and why a contact gave their consent. Do not presume that a phone number, from whatever source, equates to WhatsApp marketing consents.</p>
        <h3>Correct routing</h3>
        <p>Business initiated discussions must employ approved templates. Responses should fall within the 24 hour customer service period. This resets upon receipt of a user message.</p>
        <h3>Opt-out</h3>
        <p>Cease relevant follow-up. And, ensure that opt-out status is synchronised between marketing tools and the CRM.</p>
        <h3>Human handover</h3>
        <p>Clearly define how your team can communicate with members of staff. Prevent automation from continually re-allocating a discussion to the same team member.</p>
        <h3>Appropriate access and data</h3>
        <p>Define user roles and avoid including non-essential personal information such as medical and/or financial data in marketing processes. Refer to the relevant business sector’s regulations.</p>
        <h3>Asset ownership</h3>
        <p>Confirm that your business has control over the WhatsApp account and number. Investigate export functionality. Analyse the migration procedure and understand what will happen to thread and workflow information when changing suppliers.</p>
      </BlogSection>

      <BlogSection id={contents[15].id} title={"How to trial a tool"}>
        <ol className="list-decimal space-y-3 pl-6 marker:text-[#164E50]">
          <li>Define one actual process. For example, a consented website lead is logged in a CRM, allocated and then the appropriate acknowledgment message is sent. Subsequently, a human manages follow-up.</li>
          <li>Trial with test contacts. Assess aspects such as message delivery; consents; duplicate prevention; template rejection; opt-outs and out-of-window contacts. Do not initially trial a live mass marketing process.</li>
          <li>Confirm integration functionality. Amend a lead’s CRM stage. Receive a WhatsApp response and confirm that both systems have been updated. Investigate how a tool identifies and re-attempts to resolve issues.</li>
          <li>Confirm human handover functionality. Change discussion ownership between team members. Suspend automation. And, confirm who is accountable for subsequent actions.</li>
          <li>Assess business impact. Using similar lead groups, analyse the speed of initial human follow-up; contact success rates and booking/qualified opportunity generation. Do not rely solely on message open rates to analyse sales influence.</li>
        </ol>
        <p>From this analyse which tool is most appropriate. Consider a tool’s overall cost; functionality; support and exit procedures. Only after resolving process issues should additional automation be implemented.</p>
        <p>To analyse the underlying software functionality, refer to information on <Link href="/resources/blog/whatsapp-lead-nurture-service-businesses" className={articleLink}>WhatsApp lead nurturing</Link>, <Link href="/resources/blog/crm-tracking-setup-for-service-businesses" className={articleLink}>CRM logging</Link> and <Link href="/resources/blog/good-leads-but-no-sales" className={articleLink}>good leads but no sales</Link>. Rather than viewing platform purchase as an end-point, <Link href="/services/crm-tracking-nurture" className={articleLink}>DFY’s CRM, logging and lead nurturing service</Link> links these areas together.</p>
      </BlogSection>

      <BlogSection id={contents[16].id} title={"FAQs"}>
        <FAQ faqs={faqs} />
      </BlogSection>

      <BlogSection id={contents[17].id} title={"References and further information"}>
        <p>Official sources were analysed to inform the information regarding platform processes and functionality. Editorial information provides analysis guidance. Scenario analyses are illustrative. Functionalities and costs should again be analysed prior to purchasing or deploying tools.</p>
        <SourceList sources={sources} />
      </BlogSection>
    </BlogArticle>
  );
}
