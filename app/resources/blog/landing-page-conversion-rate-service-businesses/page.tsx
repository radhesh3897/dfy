import type { Metadata } from "next";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { SourceList } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/landing-page-conversion-rate-service-businesses";
const title = "Landing Page Conversion rates for Indian service sector businesses";
const description = "Find out what your ideal landing page conversion rate is and how to boost yours if it falls short for businesses in India who use paid digital advertising.";
const published = "2026-06-20";
const updated = "2026-12-03";

export const metadata: Metadata = pageMetadata({ title, description, path });

const contents = [
  { id: "landing-page-conversion-rate-benchmarks-by-traffic-source", label: "Landing page conversion rates broken down by traffic source" },
  { id: "the-5-most-common-reasons-a-service-business-landing-page-underperforms", label: "Top 5 reasons for poor service business landing page conversion" },
  { id: "how-to-audit-your-landing-page-conversion-rate-in-20-minutes", label: "How to assess your landing page conversion rate within 20 minutes" },
  { id: "the-highest-impact-cro-changes-for-service-business-landing-pages", label: "Key conversion rate optimisation techniques for service business landing pages" },
  { id: "what-the-data-says-about-conversion-and-speed", label: "Overview of the data relating to conversion and page speed" },
  { id: "common-questions-about-landing-page-conversion-rates", label: "Frequently asked queries regarding conversion rates" },
  { id: "sources", label: "References" },
];

const faqs = [
  {
    question: "What would constitute a strong conversion rate?",
    answer: "This is influenced by the action, user intent, device type and offering. Always analyse like-with-like data and assess qualified lead and customer outcomes too.",
  },
  {
    question: "How do I work out my enquiry conversion rate?",
    answer: "Completed enquiries divided by suitable visitors, multiplied by 100. Again, confirm the accuracy of your logging. Be sure to clarify how sessions, users and/or ad clicks have been combined (if at all).",
  },
  {
    question: "Can a simplified form affect lead quality?",
    answer: "Yes. This will depend on which questions are excluded together with how further qualification is conducted. Alongside analysing form completion rates, also analyse CPQL to establish how effective streamlining is for your business.",
  },
  {
    question: "In what order should I address areas for improvement?",
    answer: "Initially resolve malfunctions, mobile experience issues and speed concerns. Then, having analysed and refined data appropriately, investigate more nuanced options. Ensure that event logging has also been adapted to effectively evaluate the impact of later experimentation.",
  },
];

const sources = [
  { label: "Average conversion rates for landing pages – Unbounce (2024)", href: "https://unbounce.com/average-conversion-rates-landing-pages/" },
  { label: "What is a good conversion rate? – WordStream", href: "https://www.wordstream.com/blog/ws/2014/03/17/what-is-a-good-conversion-rate" },
  { label: "Why mobile speed matters – Google (2016)", href: "https://blog.google/products/admanager/the-need-for-mobile-speed/" },
  { label: "Mobile landing page speed industry standards – Think with Google (2017)", href: "https://business.google.com/ca-en/think/marketing-strategies/mobile-page-speed-new-industry-benchmarks/" },
  { label: "Milliseconds Make Millions – Deloitte (2020)", href: "https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html" },
];

const relatedArticles = [
  {
    href: "/resources/blog/clinic-landing-page-conversion",
    title: "Clinic",
    description: "Ensure your clinic landing pages accurately represent your offering. They should also support the booking and attending of appointments. Include qualification, booking and attendance assessment functions.",
  },
  {
    href: "/resources/blog/qualified-leads-vs-cost-per-lead-b2b",
    title: "Qualified Leads v Cost Per Lead – B2B",
    description: "Understand CPL, CPQL and customer acquisition cost (CAC). In addition to formulas, there is a worked example in rupees and a B2B report format to evaluate lead quality.",
  },
  {
    href: "/resources/blog/whatsapp-lead-nurture-service-businesses",
    title: "WhatsApp Lead Nurture for Service Businesses",
    description: "India-based service sector businesses can effectively use WhatsApp to promptly respond to enquirers. Discover how to devise a WhatsApp nurture pathway which turns paid advertising enquirers into callers.",
  },
];

export default function LandingPageConversionRateArticle() {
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
      category={"Landing Page Conversion rates"}
      summary={"Break down your landing page conversion rate by traffic source, device and offer. Experiment with messaging, evidence, form and mobile functionality. In addition, assess how well further inquiries convert into qualified leads."}
      labels={{
        categoryEyebrow: "Landing page conversion rates · DFY Journal",
        quickAnswer: "Fast facts",
        exploreGuide: "Read the guide",
        contents: "Below",
        relatedHeading: "Read more",
        ctaEyebrow: "Speak to Done For You",
        previousArticleLabel: "Previous article:",
        previousArticleTitle: "WhatsApp Lead Nurture for Service Businesses",
        nextArticleHeaderLabel: "Next article",
        nextArticleLabel: "Next article:",
        nextArticleTitle: "Establishing a service company online advertising feedback loop",
        byline: {
          author: "Radhesh Agrawal",
          role: "Founder, Done For You",
          publishedDate: "20th June 2026",
          updatedDate: "18th October 2026",
          updatedDateTime: "2026-10-18",
        },
      }}
      ctaTitle={"Assess your landing page and lead quality"}
      ctaText={"We will analyse the layout, offer definition, form and ad-landing page alignment of your page."}
      ctaLabel={"Book a Call"}
    >
      <BlogSection id={contents[0].id} title={contents[0].label}>
        <p>{"Break down conversion rates further by Google Search, cold social media, retargeting and by device and offer. As definitions of conversion and user intent can differ, it can be challenging to derive generalisable data from overall conversion rates."}</p>
        <p>{"Conversion rate = number of completed actions / number of suitable visitors x 100. Monitor qualified leads too to ensure that even a simplified landing page isn’t masking a decline in buyer suitability."}</p>
      </BlogSection>

      <BlogSection id={contents[1].id} title={contents[1].label}>
        <ul className="list-disc space-y-3 pl-5 marker:text-[#164E50]">
          <li><strong>Ambiguous offering</strong> – visitors aren’t clear about what is on offer or for whom.</li>
          <li><strong>Excessive form requirements</strong> – extra questions are not beneficial to the qualification process.</li>
          <li><strong>Limited suitable evidence</strong> – it is difficult to locate appropriate case studies, methodology and/or outcomes.</li>
          <li><strong>Mismatch between ad and landing page</strong> – the latter fails to deliver on the ad’s promise.</li>
          <li><strong>Poor mobile experience</strong> – for example, pages take too long to load, are not easily navigable or the CTA is hard to locate.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[2].id} title={contents[2].label}>
        <p>{"Over a defined timescale analyse numbers of visits together with enquiries and qualified leads. Break these down by traffic source and/or device. Confirm the accuracy of event logging and that sessions, users and ad clicks are not incorrectly combined unless clearly explained. Only then can the conversion rate be trusted."}</p>
        <p>{"Small data sets can lack reliability. As soon as possible, rectify any malfunctioning site components. However, ensure a large enough quantity of appropriate data is available to analyse nuanced variations in messaging and/or audience behaviour."}</p>
      </BlogSection>

      <BlogSection id={contents[3].id} title={contents[3].label}>
        <ul className="list-disc space-y-3 pl-5 marker:text-[#164E50]">
          <li>Define your audience, offering and progression action within the header and body.</li>
          <li>Position a suitable CTA where easily viewable by prepared customers.</li>
          <li>Display relevant evidence and detail subsequent steps.</li>
          <li>Assess mobile page speed and form functionality on actual mobile devices.</li>
          <li>Evaluate how these optimisations affect qualified lead and customer outcomes.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[4].id} title={contents[4].label}>
        <p>{"Published research can provide a basis for developing theories. Nevertheless, consider when and where data was obtained and also what constituted a conversion for that research."}</p>
        <p>{"For instance, if the cost per click is ₹30 and enquiries convert at a 2% rate then the cost per lead (CPL) is ₹1,500. At 8%, this reduces to ₹375. Again, these are theoretical calculations and real world data must still be analysed to assess qualification and subsequent customer conversion."}</p>
      </BlogSection>

      <BlogSection id={contents[5].id} title={contents[5].label}>
        <FAQ faqs={faqs} />
      </BlogSection>

      <BlogSection id={contents[6].id} title={contents[6].label}>
        <SourceList sources={sources} />
      </BlogSection>
    </BlogArticle>
  );
}
