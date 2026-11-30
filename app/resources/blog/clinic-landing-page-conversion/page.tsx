import type { Metadata } from "next";
import Link from "next/link";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { BlogComparisonTable } from "@/components/BlogComparisonTable";
import { Cite, SourceList } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/clinic-landing-page-conversion";
const title = "Clinic – Landing pages";
const description = "Ensure your clinic landing pages reflect the service and can facilitate appointments. Combine validation, booking and attendance evaluation.";
const published = "2026-10-19";

export const metadata: Metadata = pageMetadata({ title, description, path });

const contents = [
  { id: "service-match", label: "Does your landing page suit the service and search intention?" },
  { id: "patient-information", label: "What influences clinic selection?" },
  { id: "page-wireframe", label: "What should a clinic appointment page contain?" },
  { id: "booking-options", label: "How should phone and appointment functionality interact?" },
  { id: "appointment-form", label: "What data should be gathered by an appointment form?" },
  { id: "conversion-measurement", label: "How to evaluate enquiry to booking quality?" },
  { id: "test-priorities", label: "What should be evaluated or trialled?" },
  { id: "faqs", label: "FAQs" },
  { id: "sources", label: "References and additional resources" },
];

const faqs = [
  {
    question: "What makes a good clinic landing page enquiry conversion rate?",
    answer: "There is no single conversion rate that guarantees success. Establish how to recognise valid enquiries and suitable sessions. Then analyse like traffic, and compare the related booking and attendance rates. An increased form conversion rate can be detrimental if this is not translating into a comparable level of suitable appointments.",
  },
  {
    question: "Should a clinic landing page include a form as well as a phone number?",
    answer: "Yes, if your clinic can support both. Display team phone hours of operation. Keep the appointment request form succinct and advise whether or not reception must validate appointments. Monitor dual contact attempts and categorise these as one enquiry.",
  },
  {
    question: "Is it appropriate to gather symptom, issue and/or medical history data on an advertising landing page?",
    answer: "Only contact and appointment data should be gathered by a public appointment request form. Confidential clinical information should be processed by an appropriate separate clinical data gathering procedure. Such data must not be sent to advertising platforms for evaluation.",
  },
  {
    question: "Can a clinic replace its website landing page with a Google hosted lead form?",
    answer: "As Google does not permit healthcare advertising within its hosted lead form asset type, this is not an option. Even if a clinic utilises a lead form on its own website, this still needs to be appropriately assessed for both privacy and advertising policy compliance.",
  },
  {
    question: "Should we optimise our page to boost conversion?",
    answer: "Whilst optimising, avoid superfluous information and complications. However, ensure that essential decision making data – such as service alignment, verified doctor data, charge, location and booking functionality – continues to be provided.",
  },
];

const sources = [
  { label: "Google Ads Help – Optimise your advertising and landing pages", href: "https://support.google.com/google-ads/answer/6238826?hl=en-GB" },
  { label: "Google Advertising Policies – Lead form policy", href: "https://support.google.com/adspolicy/answer/9472930?hl=en" },
  { label: "Google Ads Help – Migrating from call advertising to call assets", href: "https://support.google.com/google-ads/answer/15453681" },
  { label: "Google Advertising Policies – Personalised advertising", href: "https://support.google.com/adspolicy/answer/143465?hl=en" },
];

const layoutRows = [
  ["Home Page", "Service, location and/or doctor, and request/phone functionality", "Have I found the right clinic for my appointment?"],
  ["Appointment Details", "Appointment scope, validated charges and appointment availability", "What am I booking and what can I expect?"],
  ["Doctor and clinic validation", "Doctor credentials, clinic images and relevant patient reviews", "Who will I be seeing and where?"],
  ["Booking functionality", "Appointment request form, phone facility and validation information", "How can I book an appointment?"],
  ["Common queries and site footers", "Directions, booking, contact and privacy links", "What key information should I have before contacting a clinic?"],
];

const formRows = [
  ["Name", "To enable reception to identify an enquiry.", "Request only essential contact identification."],
  ["Telephone number", "For reception to phone and book appointments.", "Validate number format but do not prevent entry of legitimately formatted numbers."],
  ["Preferred location/time", "To assist with both location and appointment scheduling.", "Provide only genuine choices and denote preference information as indicative."],
  ["Permissions and privacy", "To clarify how contact and data will be managed.", "Clearly indicate any optional marketing permissions."],
  ["Symptoms, issues and medical history", "Part of a different clinical data gathering process.", "Avoid including confidential clinical data within a public-facing marketing form."],
];

const articleLink = "font-medium text-[#164E50] underline decoration-[#CDEECD] underline-offset-4 transition hover:text-[#103D3F]";
const articleList = "list-disc space-y-3 pl-6 marker:text-[#164E50]";

export default function ArticlePage() {
  return (
    <BlogArticle
      path={path}
      title={title}
      description={description}
      category="Clinic marketing"
      published={published}
      updated={published}
      summary={"Ensure your clinic landing page reflects the service and location. Include solutions to common appointment queries and allow for easy phone and appointment requests. Evaluate and enhance your page based on validated enquiries, bookings and attendance. Simply increasing form completion doesn’t necessarily mean your clinic is successfully placing suitable appointments."}
      contents={contents}
      faqs={faqs}
      labels={{
        quickAnswer: "In short",
        contents: "Read on",
        exploreGuide: null,
        byline: {
          author: "Radhesh Agrawal",
          role: "Founder – Done For You",
          publishedLabel: "Published:",
          publishedDate: "19th October 2026",
        },
      }}
      ctaTitle={null}
    >
      <BlogSection id={contents[0].id} title={"Does your clinic landing page suit the service and search intention?"}>
        <ul className={articleList}>
          <li><strong>Focus on one appointment type.</strong> For example, a dental appointment should describe the appointment type. Listing all clinic services can cause confusion over whether a user has arrived at the relevant clinic. Ensure that the service, location and action remain aligned between search, advertising and landing page. Never promote a doctor at your clinic if they don’t conduct the relevant appointments.</li>
          <li><strong>Demonstrate precise location.</strong> Set out and give directions for the true clinic address. Mention parking and/or public transport provision where this is verified. Don’t fabricate a clinic branch to attempt to match a keyword.</li>
          <li><strong>Provide genuine subsequent action.</strong> If appointment availability needs to be validated by reception then “Request a dental consultation” is suitable. However, “Book a confirmed slot” necessitates a booking system with true appointment validation functionality.</li>
        </ul>
        <p><Cite href={sources[0].href}>Google advises that landing pages should correspond with both advertising and keywords</Cite>. Content should be relevant and site navigation simple. We apply these principles to the patient’s decision-making within our clinic-focused structure. Refer to our <Link className={articleLink} href="/resources/blog/google-ads-vs-meta-ads-clinics-india">clinic Google Ads versus Meta Ads resource</Link> if your preferred advertising channel is still undetermined.</p>
      </BlogSection>

      <BlogSection id={contents[1].id} title={"What influences clinic selection?"}>
        <ul className={articleList}>
          <li><strong>Doctors</strong> – accurately named and qualified (and registered where appropriate). Always validate this information with your clinic.</li>
          <li><strong>Services</strong> – the promoted service and initial appointment scope. Also advise on appointment availability. Avoid making assumptions about treatment outcomes.</li>
          <li><strong>Location and times</strong> – address and clinic hours of operation. Appointment availability should also align with this and with doctors’ availability – as can be offered by reception.</li>
          <li><strong>Price</strong> – validated appointment charges, and what is and isn’t included in this. Again, don’t suggest that appointment charge equates to total treatment cost.</li>
          <li><strong>Evidence of reliability</strong> – authentic clinic images and doctor profiles. Patient reviews can also be included, provided that the correct permissions are obtained. Never use generic images of a doctor looking after patients.</li>
          <li><strong>Later action</strong> – advise who, by what method and how an appointment will be validated. Only publish a stated timescale for responding if your team can adhere to this.</li>
        </ul>
        <p>Whilst maintaining a concise page, ensure easy access to doctor and contact details along with privacy information. People researching a clinic should not need to complete a form to obtain essential appointment information.</p>
      </BlogSection>

      <BlogSection id={contents[2].id} title={"What should a clinic appointment page contain?"}>
        <p>This is a sample structure and not a conversion-focused model. It should be personalised according to your clinic service, booking system and verifiable data.</p>
        <BlogComparisonTable
          caption={"Sample clinic landing page sections"}
          headers={["Section", "Content", "Information provided"]}
          rows={layoutRows}
        />
        <ul className={articleList}>
          <li>Use a descriptive call to action such as ‘Request dental appointment’.</li>
          <li>Ensure phone and booking functionality is accessible on mobile. A static navigation bar must not obscure form, permission and footer information.</li>
          <li>Employ easily legible fonts, and ensure that form elements are labelled. Indicate user interaction and produce supportive error alerts. Assess both desktop and real mobile phone connectivity.</li>
          <li>Following a form request, display information regarding subsequent action. Do not display validated appointments until they have been successfully booked.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[3].id} title={"How should phone and appointment request functionality interact?"}>
        <ul className={articleList}>
          <li><strong>Provide a phone facility for when members of your team can speak to people.</strong> Display phone hours of operation and a mobile phone number. Failure to answer the clinic phone is both a reception and page issue.</li>
          <li><strong>Supply a request form for those unable to phone.</strong> Ensure that this is directed to either a specific team or waiting list. Maintain a log of form completions. Rather than presuming that the team have received a form simply because there was a form success message, test this.</li>
          <li><strong>Only use a booking calendar if appointment availability can be trusted.</strong> Validate that the selected appointment includes the correct doctor, location and appointment length, and ascertain the appointment’s status. Clearly manage amendment of appointments.</li>
          <li><strong>Don’t double count.</strong> Individuals may both request an appointment and then phone. Log one distinct enquiry and its progression, rather than considering all patient interactions as separate enquiries.</li>
          <li><strong>Also, make explicit any restrictions of urgent care provision.</strong> Never utilise standard appointment request functionality as an urgent care response mechanism. Only promote the ability to provide emergency appointments if this is indeed available.</li>
        </ul>
        <p>With new Google Search functionality, <Cite href={sources[2].href}>Google’s migration guidance</Cite> highlights the value of responsive Search ads with integrated phone functionality. Although a clinic can have both a lead form function on its website and a Google hosted lead form asset, <Cite href={sources[1].href}>Google does not permit healthcare advertising within this latter asset type</Cite>.</p>
      </BlogSection>

      <BlogSection id={contents[4].id} title={"What data should be gathered by a clinic appointment request form?"}>
        <BlogComparisonTable
          caption={"Clinic appointment request form elements"}
          headers={["Element", "Reason for inclusion", "Design guidance"]}
          rows={formRows}
        />
        <ul className={articleList}>
          <li>Even if a form builder permits additional data fields, don’t simply include all possible qualification data. Only introduce an extra question if it affects scheduling or routing.</li>
          <li>Separate clinical data gathering from advertising data evaluation. Never pass clinical data such as symptoms, treatments and free text medical data to advertising platforms via URL, event or form data transmission.</li>
          <li>Confirm the permissible data evaluation for the actual healthcare service. Given the sensitivity of some health related interests, <Cite href={sources[3].href}>Google does not permit highly personalised advertising</Cite>. Thus even if a clinic engages with people, this does not automatically justify defining an advertising audience. Please see our <Link className={articleLink} href="#conversion-measurement">clinic conversion resource</Link> for further details on how to assess advertising effectiveness.</li>
          <li>Establish form validation, error management, success messages and team form reception prior to investing in extra traffic.</li>
        </ul>
      </BlogSection>

      <BlogSection id={contents[5].id} title={"How to evaluate enquiry to appointment quality?"}>
        <h3>Before evaluating pages, define metrics</h3>
        <ul className={articleList}>
          <li><strong>Enquiry conversion</strong> – number of validated enquiries linked to the page divided by number of suitable page sessions x 100. Specify the channels and timescale covered. Ensure that both versions of a page share the same definition of sessions.</li>
          <li><strong>Booking conversion</strong> – number of validated bookings from the enquiry group divided by number of validated enquiries x 100. Requests are not equivalent to bookings.</li>
          <li><strong>Attendance conversion</strong> – number of attended appointments divided by number of validated bookings for appointments in the past. Future appointments should not be included within the denominator.</li>
          <li><strong>Cost per attended appointment</strong> – the amount of advertising spend allocated to a group divided by the number of attended appointments for this group. Note that this does not incorporate agency, software or clinic running expenses – unless you specifically wish to include these.</li>
        </ul>
        <h3>Analyse the full appointment pathway</h3>
        <p>Note: This is purely an example and not a DFY outcome. Say that a campaign costs ₹30,000 and results in 1,000 suitable sessions for a clinic page. There are 50 validated enquiries, 30 validated bookings and 24 attended appointments. Assume that all 30 appointments fall in the past and that the post-enquiry period has now ended.</p>
        <ul className={articleList}>
          <li>Enquiry conversion = 50 / 1000 = 5%</li>
          <li>Booking conversion = 30 / 50 = 60%</li>
          <li>Attendance conversion = 24 / 30 = 80%</li>
          <li>Cost per attended appointment = 30,000 / 24 = ₹1,250.</li>
          <li>If a metric denominator is zero then state that it is currently non-calculable. However, do not treat zero attended appointments as indicating zero acquisition cost.</li>
        </ul>
        <p>Evaluate against similar services, locations, devices and post-enquiry periods. Assess appointment suitability via your clinic’s suitable procedure. Advertising metrics cannot determine clinical suitability. Please also refer to our <Link className={articleLink} href="/resources/blog/landing-page-conversion-rate-service-businesses">general landing page conversion resource</Link> for further information on evaluation.</p>
      </BlogSection>

      <BlogSection id={contents[6].id} title={"What should be evaluated or trialled?"}>
        <ol className="list-decimal space-y-3 pl-6 marker:text-[#164E50]">
          <li><strong>Fix functionality issues.</strong> Assess and resolve phone, form and booking functionality. Priority should always be given to fixing contact functionality even if there are other headline trialling opportunities.</li>
          <li><strong>Address search intention misalignment.</strong> Ensure that the relevant service is sent to the right location. Remove references to services that your clinic is unable to provide. Cross-reference your <Link className={articleLink} href="/resources/blog/google-ads-search-terms-clinics">clinic search term sheet</Link> alongside your landing page.</li>
          <li><strong>Supply absent decision-making information.</strong> Supply verified data concerning charges, location, doctors and validation so that this can effectively inform reception-based decision making.</li>
          <li><strong>Minimise complications.</strong> Alongside validating and analysing booking functionality, trial ways to simplify both form and action. However, fewer form fields are not always ideal.</li>
          <li><strong>Assess one major theory.</strong> Wherever practicable, maintain stable traffic and evaluation information. Allow sufficient time for both post-enquiry and appointment processing before evaluating attendance. If data volumes are insufficient, record areas of uncertainty rather than deciding upon a victor.</li>
        </ol>
        <p>For further information on implementation, please consult our <Link className={articleLink} href="/services/clinic-lead-generation">clinic lead generation</Link> and <Link className={articleLink} href="/services/landing-page-cro">landing page CRO resources</Link>. Identify the area within your evaluation that requires the next improvement based on the poorest metric result. This should not be determined solely by a generic conversion metric.</p>
      </BlogSection>

      <BlogSection id={contents[7].id} title={"FAQs"}>
        <FAQ faqs={faqs} />
      </BlogSection>

      <BlogSection id={contents[8].id} title={"References and additional resources"}>
        <p>Reference material underpins advertising platform policy and product descriptions. Evaluation structures are of an advisory nature. Examples are illustrative. Always re-verify feature and cost information prior to purchasing or releasing a product.</p>
        <SourceList sources={sources} />
      </BlogSection>
    </BlogArticle>
  );
}
