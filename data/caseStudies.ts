export type CaseStudyMetric = { value: string; label: string; showResultLabel?: boolean };
export type CaseStudyImage = { src: string; alt: string };

export type CaseStudy = {
  slug: string;
  brand: string;
  sector: string;
  featured?: boolean;
  badge?: string;
  heroSubtitle?: string;
  sectionCopy?: {
    challenge: { eyebrow: string; title: string };
    approach: { eyebrow: string; title: string };
    resultsEyebrow: string;
  };
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  cardMetric: string;
  metrics: CaseStudyMetric[];
  challenge: string;
  approach: string[];
  result: string;
  quote?: { text: string; name: string; role: string };
  heroImage: CaseStudyImage;
  proofImages: CaseStudyImage[];
  datePublished: string;
  dateModified?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "hobfit",
    brand: "Hobfit",
    sector: "Fitness and gym lead generation",
    featured: true,
    heroSubtitle: "Exercise & gym acquisition",
    badge: "Shark Tank India",
    sectionCopy: {
      challenge: { eyebrow: "The problem", title: "Issues faced by Hobfit" },
      approach: { eyebrow: "How DFY helped", title: "Our method" },
      resultsEyebrow: "Outcomes",
    },
    title: "Hobfit – 3.8x ROAS and >₹28L profit via Meta Ads",
    metaTitle: "Hobfit Case Study: 3.8x ROAS Fitness Lead Generation",
    metaDescription:
      "A fitness brand saw its Meta Ads perform at a 3.8x ROAS after optimising for quality members rather than low cost clicks.",
    summary:
      "A fitness brand saw its Meta Ads perform at a 3.8x ROAS after optimising for quality members rather than low cost clicks.",
    cardMetric: "3.8× ROAS · ₹28L+ profit",
    metrics: [
      { value: "3.8x", label: "ROAS" },
      { value: ">₹28L", label: "Profit" },
      { value: ">₹15L", label: "Ad budget", showResultLabel: false },
    ],
    challenge:
      "Prior to using Done For You, Hobfit had been running Meta Ads which resulted in people clicking through but not converting into members. Although the analytics showed good looking data, in practice only a small proportion of these leads decided to attend classes. Also, the Meta ad account was optimised for low cost form fills, not for people most inclined to pay to become a member.",
    approach: [
      "Defined a new audience based on true fitness related interest, not generalised and low-cost audiences.",
      "Developed data supported advertising that highlighted real classes and community, to appeal to those interested in becoming members.",
      "Further refined lead acquisition processes so those with true interest could be identified prior to being defined as leads.",
      "Linked Hobfit’s member acquisition data to Meta, so that the Meta algorithm could learn from purchasers, not just browsers.",
    ],
    result:
      "Throughout, Hobfit maintained a steady 3.8x ROAS. It also generated over ₹28L in profit and increased its ad budget to >₹15L. Crucially, the leads now all seem highly motivated to become Hobfit members and the community continues to expand steadily each week.",
    quote: {
      text:
        "Before this, our ads were just burning money on random clicks. Now every lead feels genuinely ready to join our classes, and our community keeps growing week after week.",
      name: "Gaurav Dua",
      role: "Co-Founder, Hobfit",
    },
    heroImage: { src: "/case-studies/hobfit-sharktank.png", alt: "Hobfit on Shark Tank India" },
    proofImages: [
      { src: "/case-studies/hobfit-account.png", alt: "Hobfit’s Meta Ads account, with >₹6.8L in ad budget management" },
    ],
    datePublished: "2026-06-27",
    dateModified: "2026-10-19",
  },
  {
    slug: "nmims",
    brand: "NMIMS",
    sector: "Online MBA lead generation",
    title: "NMIMS: Ad creative for online MBA enquiries",
    metaTitle: "NMIMS Case Study: Online MBA Ad Creative",
    metaDescription:
      "See Done For You's NMIMS online MBA ad creative and client feedback on lead quality, ad spend, and revenue visibility.",
    summary:
      "Online MBA ads used career progression and admissions messaging. Client feedback reported better lead quality, less wasted spend, and clearer revenue impact.",
    cardMetric: "Online MBA campaign",
    metrics: [
      { value: "Improved", label: "Lead quality" },
      { value: "Reduced", label: "Wasted spend" },
      { value: "Clearer", label: "Revenue impact" },
    ],
    challenge:
      "The ads needed to communicate why an online MBA was relevant to working professionals considering their next career step.",
    approach: [
      "Showed how an online MBA could support career progression and a move into leadership.",
      "Used different angles for working professionals and people already looking for admissions information.",
      "Gave prospective students a clear next step with an application or enquiry call to action.",
    ],
    result:
      "Client feedback highlighted improved lead quality, less wasted spend, and a clearer view of the campaign’s revenue impact.",
    quote: {
      text:
        "What stood out most was the quality of the system DFY built for us. Lead quality improved, wasted spend reduced, and the revenue impact became much more visible. Their processes and execution are phenomenal.",
      name: "Manish Agrawal",
      role: "NMIMS",
    },
    heroImage: {
      src: "/creative/in-house-creative-04.png",
      alt: "NMIMS Online MBA ad with the headline Stop Reporting, Start Leading",
    },
    proofImages: [
      { src: "/creative/in-house-creative-01.png", alt: "NMIMS Online MBA career progression ad" },
    ],
    datePublished: "2026-11-24",
  },
  {
    slug: "talentz",
    brand: "TalentZ",
    sector: "Overseas recruitment lead generation",
    title: "TalentZ: qualified leads from 23% to 63% tapping overseas markets",
    metaTitle: "TalentZ Case Study: Qualified Leads 23% to 63%",
    metaDescription:
      "How Done For You helped TalentZ reach overseas markets and lift qualified leads from 23% to 63% at a 4.8x ROI on ₹1.34L of ad spend.",
    summary:
      "Fresh overseas sign-ups dropped straight into the shared tracker as TalentZ lifted qualified leads from 23% to 63% at 4.8x ROI.",
    cardMetric: "Qualified leads 23% → 63%",
    metrics: [
      { value: "23% → 63%", label: "Qualified leads" },
      { value: "4.8×", label: "ROI" },
      { value: "₹6.45L", label: "Revenue on ₹1.34L spend" },
    ],
    challenge:
      "TalentZ wanted to reach overseas markets such as Canada, but only 23% of incoming leads were qualified. The team also lacked a fast, shared way to capture and act on every new sign-up as it landed.",
    approach: [
      "Targeted overseas intent with creative built for that specific audience.",
      "Connected leads to a shared WhatsApp tracker so the team captured every new sign-up the moment it landed.",
      "Tightened qualification to filter out poor-fit enquiries before sales spent time on them.",
      "Reviewed lead quality continuously to keep raising the qualified-lead rate.",
    ],
    result:
      "Qualified leads rose from 23% to 63%, and ₹1.34L of ad spend returned ₹6.45L in revenue, a 4.8x ROI. New conversions from overseas markets were captured in real time in the shared tracker.",
    heroImage: {
      src: "/case-studies/talentz-tracker.png",
      alt: "TalentZ shared WhatsApp tracker capturing new overseas sign-ups in real time",
    },
    proofImages: [
      { src: "/case-studies/talentz-kratika.png", alt: "Kratika, client at TalentZ" },
    ],
    datePublished: "2026-06-27",
  },
  {
    slug: "reliance-animation",
    brand: "Reliance Animation",
    sector: "EdTech enrolment lead generation",
    title: "Reliance Animation: ₹1L in, ₹14.5L out (14× ROAS)",
    metaTitle: "Reliance Animation Case Study: 14x ROAS EdTech Leads",
    metaDescription:
      "How Done For You turned ₹1L of ad spend into ₹14.5L revenue (14x ROAS) for Reliance Animation, driving 100+ enrolment leads from Meta and Google Ads.",
    summary:
      "One month of Google and Meta lead campaigns: 2,645 paid clicks and 100+ enrolment leads, returning close to 14x on ad spend.",
    cardMetric: "₹1L → ₹14.5L (14× ROAS)",
    metrics: [
      { value: "≈14×", label: "Return on ad spend" },
      { value: "₹14.5L", label: "Revenue from ₹1L spend" },
      { value: "100+", label: "Enrolment leads" },
    ],
    challenge:
      "Reliance Animation needed a steady flow of enrolment leads for its animation courses without overspending. The goal was qualified enrolment enquiries, not just cheap clicks.",
    approach: [
      "Ran Meta lead campaigns alongside Google Search to capture both demand and intent.",
      "Targeted prospects with genuine interest in animation courses.",
      "Tracked spend, clicks, and enrolment leads so the budget stayed efficient.",
      "Optimized toward enrolment-quality leads, not raw volume.",
    ],
    result:
      "One month of campaigns produced 2,645 paid clicks and 100+ enrolment leads, turning roughly ₹1L of ad spend into ₹14.5L in revenue, a return of close to 14x on ad spend.",
    heroImage: {
      src: "/case-studies/reliance-proof.png",
      alt: "Reliance Animation Meta and Google Ads dashboards showing ₹1L spend returning ₹14.5L revenue at 14x ROAS",
    },
    proofImages: [],
    datePublished: "2026-06-27",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
