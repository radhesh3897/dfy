import type { Metadata } from "next";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { Cite, SourceList } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/whatsapp-lead-nurture-service-businesses";
const title = "WhatsApp lead nurturing for service providers";
const description = "WhatsApp can be used effectively by Indian service providers to help follow up with enquirers. Discover how to create a WhatsApp lead nurturing programme to turn advertising leads into appointments.";
const published = "2026-06-20";
const updated = "2026-12-03";

export const metadata: Metadata = pageMetadata({ title, description, path });

const contents = [
  { id: "why-most-service-businesses-lose-leads-between-form-submit-and-first-call", label: "Why many service providers fail to convert form leads into appointments" },
  { id: "how-to-structure-a-5-day-whatsapp-nurture-sequence", label: "Creating a 5 day WhatsApp lead nurturing programme" },
  { id: "whatsapp-business-app-vs-whatsapp-business-api-which-do-you-need", label: "WhatsApp Business App or WhatsApp Business API – which should you use?" },
  { id: "how-to-connect-whatsapp-nurture-to-your-paid-ad-campaigns", label: "Linking WhatsApp lead nurturing to advertising" },
  { id: "what-the-data-says-about-messaging-and-speed", label: "Insights on messaging and speed" },
  { id: "common-questions-about-whatsapp-lead-nurture", label: "Frequently asked questions" },
  { id: "sources", label: "References" },
];

const faqs = [
  {
    question: "How many WhatsApp follow up messages should I send?",
    answer: "Determine the optimum number based upon the buying journey and the enquirer’s communication preference. Again, the 5 day sample can be modified or halted if there is a response, appointment or opt-out.",
  },
  {
    question: "What type of messaging consent should I obtain?",
    answer: "Unambiguously convey both the planned method of communication and the nature of follow up. Adhere to relevant guidelines and current WhatsApp Business Messaging Policy. Note that a third party integration does not automatically ensure conformity is achieved.",
  },
  {
    question: "When do I need to use the Business Platform?",
    answer: "If you require extra CRM functionality, team co-operation and/or integration, then consider utilising this. As mentioned above, there is no fixed monthly lead target which necessitates its usage.",
  },
  {
    question: "How much does the Platform cost to use for messaging?",
    answer: "Meta provides details of costs for message dispatch depending upon region and type. Again, rates differ from region to region. Always determine current costs and note any special cases. Also factor in possible third party charges.",
  },
];

const sources = [
  { label: "SMS versus WhatsApp for business Twilio", href: "https://www.twilio.com/en-us/blog/insights/best-practices/sms-vs-whatsapp-for-business" },
  { label: "Win With Conversations Bain & Company (2024)", href: "https://www.bain.com/insights/win-with-conversations/" },
  { label: "GenAI powered conversational commerce in India Meta and Bain (2024)", href: "https://about.fb.com/news/2024/05/genai-powered-conversational-commerce-to-fuel-business-growth-in-india/" },
  { label: "The Short Life of Online Sales Leads Harvard Business Review (2011)", href: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" },
];

const relatedArticles = [
  {
    href: "/resources/blog/whatsapp-business-api-tools-india",
    title: "Top 10 WhatsApp Business API follow up platforms (India)",
    description: "Pick from WhatsApp Business API led platforms which provide team messaging, no-code, cross-channel and/or developer options. Analyse subscription, personnel, automation and messaging expenses. Test platforms and ensure that they are able to gather messaging consents, update a CRM and manage opt-outs. Furthermore, confirm that they can transfer discussions to staff. Yet, no platform can definitively assure greater sales and/or compliance.",
  },
  {
    href: "/resources/blog/crm-tracking-setup-for-service-businesses",
    title: "CRM tracking establishment for service providers using advertising",
    description: "The majority of service providers who utilise advertising do not currently have CRM tracking in place. Discover how to implement this so that your advertising can benefit from genuine sales data and not just from form completions.",
  },
  {
    href: "/resources/blog/good-leads-but-no-sales",
    title: "Good leads but no sales",
    description: "Analyse why high quality leads are not converting. Assess the sales process, for example, messaging, appointments, quotation and selling. Investigate and record the cause. Designate ownership for remedying the situation. Reflect too on the sales lifecycle.",
  },
];

export default function WhatsappLeadNurtureArticle() {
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
      category={"Lead nurture"}
      summary={"Respond to an enquirer’s request, provide suitable information and suggest progression. Ensure you seek and respect opt-out requests and analyse responses, appointments and clients, attributing them back to the source of the initial lead."}
      labels={{
        categoryEyebrow: "Lead nurture",
        quickAnswer: "Summary",
        exploreGuide: "Read more",
        contents: "Below",
        relatedHeading: "Continue",
        ctaEyebrow: "Speak to Done For You",
        previousArticleLabel: "Previous article",
        previousArticleTitle: "Interior Design Lead Generation in India – Generating Stronger Project Leads",
        nextArticleHeaderLabel: "Next",
        nextArticleLabel: "Next article",
        nextArticleTitle: "Landing Page Conversion Rates – India",
        byline: {
          author: "Radhesh Agrawal",
          role: "Founder, Done For You",
          publishedLabel: "",
          publishedDate: "Jun 20, 2026",
          updatedLabel: "Updated:",
          updatedDate: "Oct 18, 2026",
          updatedDateTime: "2026-10-18",
        },
      }}
      ctaTitle={"Relating follow up to improved sales dialogue"}
      ctaText={"We will evaluate your existing follow up procedure and illustrate where along the form-to-appointment continuum leads are becoming disengaged. Book a call to undertake this work."}
      ctaLabel={"Book a Call"}
    >
      <BlogSection id={contents[0].id} title={contents[0].label}>
        <p>People can become disengaged if the response to their enquiry is late, unspecific or not relevant. Clearly define what to expect in terms of follow up and facilitate further discussion.</p>
        <p>Whilst team members prepare a response, an automated message can be sent to recognise an enquirer’s request. Modify or halt follow up if there is a response, appointment or opt-out.</p>
      </BlogSection>

      <BlogSection id={contents[1].id} title={contents[1].label}>
        <p>This is a sample programme which can then be personalised to match both the buying journey and the enquirer’s preferred communication method. Daily messages are not essential.</p>
        <ul className="list-disc space-y-3 pl-5 marker:text-[#164E50]">
          <li><strong>Day 1</strong> – Recognise the enquiry, confirm the business and indicate progression.</li>
          <li><strong>Day 2</strong> – Provide relevant information such as an informative article or respond to an enquirer’s query regarding the service.</li>
          <li><strong>Day 3</strong> – Send a genuine, relevant case study with permission. Only use real client examples.</li>
          <li><strong>Day 4</strong> – Respond to a probable concern relating to the service offering, timescale or methodology.</li>
          <li><strong>Day 5</strong> – Present a distinct response or appointment option. Halt the pre-planned nurturing when the dialogue evolves.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[2].id} title={contents[2].label}>
        <p>Business App is suitable for personal interactions. If you require enhanced CRM functionality, team collaboration and/or integration, then consider using the Business Platform. Decisions should rest upon functional requirements not an arbitrary monthly lead target.</p>
        <p><Cite href="https://business.whatsapp.com/products/platform-pricing">Meta details Platform costs according to region and message type</Cite>. Again, rates differ from region to region. Always verify current costs, noting any special cases and additional charges imposed by third parties.</p>
      </BlogSection>

      <BlogSection id={contents[3].id} title={contents[3].label}>
        <p>Include within the CRM, information about an enquirer’s preferred communication method and the advertising source. Using a compatible integration, send relevant messages and amend the CRM entry to reflect responses, appointments and opt-outs.</p>
        <p>Investigate duplicate message sending, suppression, routing and error protocols. As noted above, analyse responses, qualified dialogues and clients, again attributing these to the origin of the lead. Simply using automation does not automatically ensure effective message dispatch and conversion.</p>
      </BlogSection>

      <BlogSection id={contents[4].id} title={contents[4].label}>
        <p>Assess the success of your nurturing by analysing your message dispatch, responses, appointments and opt-outs together with client results. An overall open rate figure does not necessarily indicate that a specific audience will engage effectively with messages.</p>
        <p>Throughout the nurturing process, both messaging consent and platform suitability are crucial. Ensure that template and follow up messages comply with the current <Cite href="https://business.whatsapp.com/policy">WhatsApp Business Messaging Policy</Cite>.</p>
      </BlogSection>

      <BlogSection id={contents[5].id} title={contents[5].label}>
        <FAQ faqs={faqs} />
      </BlogSection>

      <BlogSection id={contents[6].id} title={contents[6].label}>
        <SourceList sources={sources} numberSuffix="" />
      </BlogSection>
    </BlogArticle>
  );
}
