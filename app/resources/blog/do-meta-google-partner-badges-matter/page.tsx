import type { Metadata } from "next";
import Link from "next/link";
import { BlogArticle, BlogSection } from "@/components/BlogArticle";
import { Cite, SourceList } from "@/components/Citations";
import { FAQ } from "@/components/FAQ";
import { pageMetadata } from "@/lib/site";

const path = "/resources/blog/do-meta-google-partner-badges-matter";
const title = "Are Google and Meta agency partnership badges important?";
const description = "This section explains what the Meta Business Partner and Google Partner badges mean and how agencies can become partners. It also describes what is and isn’t covered by these partnerships and gives tips for how to utilise them.";
const published = "2026-06-28";
const updated = "2026-12-03";

export const metadata: Metadata = pageMetadata({ title, description, path });

const contents = [
  { id: "what-is-a-meta-business-partner-and-what-does-it-mean", label: "Definition of Meta Business Partner" },
  { id: "what-is-google-partner-status-and-how-is-it-earned", label: "Definition and route to Google Partner status" },
  { id: "the-numbers-behind-the-badges", label: "Quantitative requirements" },
  { id: "what-these-badges-genuinely-signal", label: "What is shown by the badges" },
  { id: "what-these-badges-do-not-guarantee", label: "What is not assured by the badges" },
  { id: "how-to-use-a-badge-as-one-filter-among-several", label: "How to use the badges as one selection criterion" },
  { id: "what-founders-ask-about-partner-badges", label: "Founder queries on partner badges" },
  { id: "sources", label: "References" },
];

const googlePartnerAnswer = [
  "Companies must fulfil Google’s partner standards in relation to performance, ad spend and personnel. These are reviewed daily. Specifically, a business must obtain a minimum 70% optimisation score, have an aggregate ad spend of at least $10,000 for any 90 day period across its managed accounts and ensure that a minimum of 50% of its account strategists are Google Ads certified. Again, within each product type that has significant ad spend, someone on the team must also have that specific Google Ads certification. Google Partnerships are granted to companies that are within the top 3% of Google’s partner scheme for a given country.",
  "Unlike a certificate, Google’s Partner badge is dynamic as the partner conditions are regularly reviewed.",
];

const faqs = [
  {
    question: "Definition of Meta Business Partner?",
    answer: "A Meta Business Partner is an agency or service organisation that has been recognised by Meta for both fulfilling its partner scheme standards and for maintaining compliance. In order to become a partner, a company must have a confirmed business in Meta Business Manager. Its personnel must also be Meta certified and it must demonstrate sound ad spend management. Furthermore, a business must continually comply with Meta’s standards in order to maintain partner status. Essentially, the badge reflects fundamental digital platform skills.",
  },
  {
    question: "How do agencies become Google Partners?",
    answer: googlePartnerAnswer.join(" "),
    content: googlePartnerAnswer.map(paragraph => <p key={paragraph}>{paragraph}</p>),
  },
  {
    question: "Do Google Partner and Meta Business Partner badges ensure success?",
    answer: "No. Both badges simply show that an agency has met a digital platform’s standards in relation to ad spend, personnel and account health. They do not indicate if an agency can successfully convert ad spend into suitable leads for your particular B2B offering or whether it will be truthful. Having verified a company’s partner status, further analyse it using case studies, CRM and lead management procedures and references.",
  },
  {
    question: "Should I investigate an agency’s partner status?",
    answer: "Yes. As an initial screening mechanism, it demonstrates that an agency has adequate active ad spend to gain platform access and has personnel with the relevant certifications. It also shows that an agency is compliant with Meta. Nonetheless, it does not indicate that an agency is suitable for your sector or sales cycle. Therefore, it should be investigated early in the selection process.",
  },
  {
    question: "What is the distinction between Google Partner and Google Ads certified?",
    answer: "Google Ads certified is an individual qualification attained by passing Google’s Google Ads examination. By contrast, Google Partner is a corporate status that a company achieves by meeting the performance, ad spend and personnel criteria for its team and managed accounts. Therefore, a single certified person does not render a company a Google Partner.",
  },
  {
    question: "How do I confirm an agency’s partner status?",
    answer: "Ask for and independently check the validity of either a current digital platform profile or verification link for the agency. Subsequently analyse its personnel, case studies, analysis and references.",
  },
];

const sources = [
  { label: "Google Ads Help – How to become a Google Partner or Premier Partner.", href: "https://support.google.com/google-ads/answer/9702452?hl=en" },
  { label: "Meta for Business – Meta Business Partner Program Policies.", href: "https://www.facebook.com/business/marketing-partners/become-a-partner/fmp-product-policies" },
  { label: "Meta for Business – Become a Meta Business Partner.", href: "https://www.facebook.com/business/marketing-partners/become-a-partner" },
];

const relatedArticles = [
  {
    href: "/resources/blog/b2b-meta-ads-agency-cost-india",
    title: "Costs for Meta ads agency",
    description: "Break down a quote and then produce a rupee based budget. Explain alternative charging models and include an example. Finally, identify essential components of quotes.",
  },
  {
    href: "/resources/blog/meta-ads-agency-red-flags",
    title: "Meta Ads Agency Red Flags: 6 Signs to Walk Away",
    description: "Identify Meta ads agency red flags which all B2B founders should be aware of. These include agencies that only report on CPL, that seek to take over ad accounts, promise to deliver leads, fail to integrate CRM and enforce contract lock-in.",
  },
  {
    href: "/resources/blog/does-your-b2b-ads-agency-need-industry-experience",
    title: "Does Your B2B Ads Agency Need Industry Experience?",
    description: "Provide an honest view on the relevance of industry experience in selecting a marketing agency. Include situations where sector knowledge is and isn’t important and explain how to self-assess an agency.",
  },
];

const articleLink = "font-medium text-[#164E50] underline decoration-[#CDEECD] underline-offset-4 transition hover:text-[#103D3F]";

export default function DoMetaGooglePartnerBadgesMatterArticle() {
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
      category={"Agency Partnerships"}
      summary={"Partner badges show that an agency has met a certain standard within a digital platform. After confirming that a company is currently a partner, investigate case studies, account ownership, analysis and the personnel involved. However, the badge does not ensure future success."}
      labels={{
        categoryEyebrow: "Agency Partnerships DFY Journal",
        quickAnswer: "The bottom line",
        exploreGuide: "Read the article",
        contents: null,
        relatedHeading: "Continue",
        ctaEyebrow: "Speak to Done For You",
        previousArticleLabel: "<< Previous Article",
        previousArticleTitle: "Deal Size and Sales Cycle – Selecting an Agency",
        nextArticleHeaderLabel: "Next",
        nextArticleLabel: "Next Article >>",
        nextArticleTitle: "Real Estate Lead Generation in India – Qualified Buyer Leads",
        byline: {
          author: "Radhesh Agrawal",
          role: "Founder – Done For You",
          publishedLabel: "",
          publishedDate: "Jun 28th 2026",
          updatedLabel: "",
          updatedDate: "Oct 18th 2026 (updated)",
          updatedDateTime: "2026-10-18",
        },
      }}
      ctaTitle={"Analyse an agency’s personnel"}
      ctaText={"Book a call to discuss relevant B2B results and analysis together with how an agency would manage your account."}
      ctaLabel={"Book a Call"}
    >
      <BlogSection id={contents[0].id} title={contents[0].label}>
        <p>Companies and agencies can become Meta Business Partners if they satisfy Meta’s standards and remain compliant. Furthermore, in order to become a partner, businesses must have a confirmed business. <Cite href={sources[1].href}>Meta’s policies for its partner scheme</Cite> highlight that all those wanting to become partners must have a confirmed business.</p>
        <p>Alongside a confirmed business, a Meta partner with a badge has proven ad spend management skills, personnel with Meta Blueprint qualifications and a compliant Business Manager account (with no recent non-compliance issues). Although Meta is less open about the precise amount of ad spending than Google, it is clear that the partner with a badge is well beyond the basic level. Non-compliant accounts result in disqualification.</p>
        <p>Thus, a Meta Business Partner is a certified and compliant advertising business that Meta is happy to associate itself with. Again, this is significant information. Crucially, it represents a baseline standard, not an elite level.</p>
      </BlogSection>

      <BlogSection id={contents[1].id} title={contents[1].label}>
        <p>Google is much more explicit about its partner requirements. To become a Google Partner, an agency must fulfil three areas – performance, ad spend and personnel. These are reviewed on a daily basis. According to <Cite href={sources[0].href}>Google Ads Help</Cite>, these areas are:</p>
        <ul className="list-disc space-y-3 pl-6 marker:text-[#164E50]">
          <li><strong>Performance</strong> – having a minimum of 70% optimisation score on the Ads manager account.</li>
          <li><strong>Ad spend</strong> – collectively, the agency’s managed accounts must have an ad spend of at least $10,000 in any 90 day period.</li>
          <li><strong>Personnel</strong> – at least 50% of account strategists must be Google Ads certified. Moreover, for each product type that has significant ad spend, someone on the team must also have that specific Google Ads certification. Companies in the top 3% of Google’s partner scheme in a particular country become Premier Partners.</li>
        </ul>
        <p>As Google continually reviews its partner requirements, someone can lose their Google Partner status if they allow their optimisation score to fall and/or breach either the ad spend or personnel standards. Hence, in comparison with a certificate, Google’s Partner badge is more dynamic.</p>
      </BlogSection>

      <BlogSection id={contents[2].id} title={contents[2].label}>
        <p>As noted, Google is very clear about what partners must achieve. They must obtain a minimum 70% optimisation score, ensure that the collective ad spend of their managed accounts is at least $10,000 for any 90 day period and that at least 50% of account strategists are Google Ads certified. <Cite href={sources[0].href}>Google Ads Help</Cite> reiterates that these are all daily reviewed. Premier Partnerships are awarded to the top 3% of partner companies within a country.</p>
        <p>Whilst Meta’s partner scheme requires a confirmed business and ongoing compliance, only those fulfilling the requirements can be partners and display the badge. Importantly, <Cite href={sources[1].href}>Meta’s policies</Cite> emphasise that the badge must not be utilised in a manner that implies that the Meta brand is endorsing a company’s services. Further, whilst a company can inherit a parent company’s partner status, each business must qualify separately. Thus, it is the individual business for which you are engaging that possesses the partner badge – not a wider network to which it may loosely belong.</p>
      </BlogSection>

      <BlogSection id={contents[3].id} title={contents[3].label}>
        <p>Badges are valuable. Not only do they indicate that an agency has fundamental digital platform skills (as you wouldn’t accidentally gain a 70% optimisation score or personnel with Google/ Meta qualifications), but they also suggest that there has been some due diligence. Both Meta and Google both require partners to be compliant and to have healthy accounts. Further, the badges imply that an agency has sufficient active ad spend so as to have actual personnel working on its accounts – rather than just theoretical knowledge about digital advertising.</p>
        <p>Practically, partners frequently enjoy enhanced platform access and support. Thus, if an ad account is highlighted or a campaign malfunctions, support can often be obtained more swiftly. Given that your ad spend is at stake, such support is valuable. Again, this relates to the key issue of <Link href="/resources/blog/media-buying-expertise-b2b-ads-agency" className={articleLink}>how well a B2B advertising agency understands media purchasing</Link>. The badges can therefore act as an indicator of this, although they are not definitive.</p>
      </BlogSection>

      <BlogSection id={contents[4].id} title={contents[4].label}>
        <p>Unfortunately, this is often omitted from agency presentations. Badges give no information regarding an agency’s success. They do not reveal whether it is able to convert ad spend into suitable leads for your B2B offering. Although the badges do relate to platform standards (performance, ad spend and compliance), they do not show whether the leads that result are those that your sales force can successfully sell.</p>
        <p>Further, badges provide no information on whether an agency is appropriate for your B2B business. For instance, a company may simultaneously possess both badges and specialise in managing high ad spend for e-commerce accounts, yet it may have never previously dealt with a considered, lengthy cycle B2B sale involving a limited purchasing committee. Moreover, badges do not confirm an agency’s integrity. Many bona fide partners still provide misleading data and avoid answering difficult questions. Again, it is important to recognise that a badge is only a selection tool – not a reference for character. Finally, there are also <Link href="/resources/blog/meta-ads-agency-red-flags" className={articleLink}>Meta ads agency red flags</Link> that are never identified by a badge.</p>
      </BlogSection>

      <BlogSection id={contents[5].id} title={contents[5].label}>
        <p>Utilise the badges as an initial screening mechanism. Should an agency profess to managing substantial Meta or Google ad spend but does not have a badge, this is worthy of further investigation. Following badge verification, however, move on to the actual determining factors for success.</p>
        <p>Look for case studies in your area and analyse them thoroughly. As discussed, this article shows <Link href="/resources/blog/how-to-evaluate-marketing-agency-case-studies" className={articleLink}>how to recognise a credible case study</Link>. Investigate an agency’s CRM and lead management procedures and then contact two or three references. Our pillar on <Link href="/resources/blog/how-to-choose-b2b-meta-ads-agency-india" className={articleLink}>how to select a suitable B2B Meta ads agency in India</Link> appropriately places the importance of badges within the overall selection process.</p>
        <p>Before proceeding, independently confirm an agency’s partner status via the relevant digital platform. Request this information from DFY or from shortlisted agencies and also identify who will be responsible for your account.</p>
      </BlogSection>

      <BlogSection id={contents[6].id} title={contents[6].label}>
        <FAQ faqs={faqs} />
      </BlogSection>

      <BlogSection id={contents[7].id} title={contents[7].label}>
        <SourceList sources={sources} />
      </BlogSection>
    </BlogArticle>
  );
}
