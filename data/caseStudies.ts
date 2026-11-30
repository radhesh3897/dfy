type CaseStudyDetailMetric = {
  value?: string;
  label: string;
  resultLabel?: string;
  showResultLabel?: boolean;
};

export type CaseStudyMetric = CaseStudyDetailMetric & { value: string };
export type CaseStudyImage = { src: string; alt: string };

type CaseStudyCard = {
  slug: string;
  brand: string;
  sector: string;
  summary: string;
  cardMetric: string;
};

export type CaseStudy = CaseStudyCard & {
  featured?: boolean;
  badge?: string;
  heroEyebrow?: string;
  heroSubtitle?: string;
  heroSummary?: string;
  sectionCopy?: {
    challenge: { eyebrow: string; title: string };
    approach: { eyebrow: string; title: string };
    resultsEyebrow: string;
    related?: { eyebrow: string; title: string; linkLabel: string; cards: CaseStudyCard[] };
    closing?: { eyebrow?: string; title: string; text: string; buttonLabel?: string };
  };
  title: string;
  metaTitle: string;
  metaDescription: string;
  metrics: CaseStudyMetric[];
  detailMetrics?: CaseStudyDetailMetric[];
  challenge: string;
  approach: string[];
  result: string;
  quote?: { text: string; name: string; role: string; separator?: string };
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
      closing: {
        title: "Would you like to achieve the same as Hobfit?",
        text: "We can analyse your advertising, web page, analytics and CRM re-action and identify where your lead generation is being lost.",
        buttonLabel: "Book A Call",
      },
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
    title: "NMIMS – online MBA awareness and admissions",
    heroSummary:
      "Our online MBA advertising focussed around career development and admissions. Clients observed that lead quality had been enhanced, there was less inefficient spending and there was also greater transparency around the financial return on marketing investment.",
    metaTitle: "NMIMS Case Study: Online MBA Ad Creative",
    metaDescription:
      "See Done For You's NMIMS online MBA ad creative and client feedback on lead quality, ad spend, and revenue visibility.",
    summary:
      "Online MBA ads used career progression and admissions messaging. Client feedback reported better lead quality, less wasted spend, and clearer revenue impact.",
    cardMetric: "Online MBA campaign",
    sectionCopy: {
      challenge: { eyebrow: "Challenge", title: "Understanding NMIMS’ challenge" },
      approach: { eyebrow: "DFY’s solution", title: "Methodology" },
      resultsEyebrow: "Outcomes",
      related: {
        eyebrow: "Further outcomes",
        title: "Additional DFY case studies",
        linkLabel: "View case study",
        cards: [
          {
            slug: "hobfit",
            brand: "Hobfit",
            sector: "Fitness and gym lead generation",
            cardMetric: "3.8× ROAS · Profit of ₹28L+",
            summary:
              "A Shark Tank India fitness brand increased its ROAS 3.8x and generated profits in excess of ₹28L by optimising Meta Ads for real, not low cost, member sign up.",
          },
          {
            slug: "talentz",
            brand: "TalentZ",
            sector: "Overseas recruitment lead generation",
            cardMetric: "Qualified leads 23% ➝ 63%",
            summary:
              "New overseas registrations automatically entered a common tracking system. TalentZ successfully boosted qualified leads to 63% (4.8x ROI).",
          },
          {
            slug: "reliance-animation",
            brand: "Reliance Animation",
            sector: "EdTech lead generation",
            cardMetric: "Investment increased from ₹1L to ₹14.5L (14× ROAS)",
            summary:
              "Within one month, 2,645 paid clicks from a combined Google and Meta advertising campaign generated 100+ leads which resulted in almost 14x return on advertising investment.",
          },
        ],
      },
    },
    metrics: [
      { value: "Better", label: "Leads" },
      { value: "Less", label: "Inefficient expenditure" },
      { value: "Greater", label: "Transparency of financial return" },
    ],
    challenge:
      "It was essential that the advertising illustrated the value of an online MBA for those in careers and seeking new career direction.",
    approach: [
      "Demonstrate the value of the online MBA for career development and leadership transition.",
      "Tailor advertising to suit both career-focused individuals and those who want admissions information.",
      "Encourage potential customers to either apply or contact someone for further information.",
    ],
    result:
      "As previously mentioned, clients saw that lead quality was enhanced, there was less inefficient expenditure and there was also greater understanding around the financial return on a marketing investment.",
    quote: {
      text:
        "What stood out most was the quality of the system DFY built for us. Lead quality improved, wasted spend reduced, and the revenue impact became much more visible. Their processes and execution are phenomenal.",
      name: "Manish Agrawal",
      role: "NMIMS",
      separator: " – ",
    },
    heroImage: {
      src: "/creative/in-house-creative-04.png",
      alt: "NMIMS’ ‘Stop Reporting, Start Leading’ Online MBA ad",
    },
    proofImages: [
      { src: "/creative/in-house-creative-01.png", alt: "NMIMS’ Online MBA career development advertising" },
    ],
    datePublished: "2026-11-24",
    dateModified: "2026-11-30",
  },
  {
    slug: "talentz",
    brand: "TalentZ",
    sector: "Overseas recruitment lead generation",
    heroEyebrow: "",
    title: "TalentZ – boost qualified leads to 63% for international markets",
    heroSummary:
      "TalentZ successfully boosted their qualified leads for international markets to 63% and achieved an impressive 4.8x return on investment.",
    metaTitle: "TalentZ Case Study: Qualified Leads 23% to 63%",
    metaDescription:
      "How Done For You helped TalentZ reach overseas markets and lift qualified leads from 23% to 63% at a 4.8x ROI on ₹1.34L of ad spend.",
    summary:
      "Fresh overseas sign-ups dropped straight into the shared tracker as TalentZ lifted qualified leads from 23% to 63% at 4.8x ROI.",
    cardMetric: "Qualified leads 23% → 63%",
    sectionCopy: {
      challenge: { eyebrow: "Challenge", title: "Overview of the problem" },
      approach: { eyebrow: "What DFY delivered", title: "Solution" },
      resultsEyebrow: "Outcomes",
      related: {
        eyebrow: "Further outcomes",
        title: "Other DFY success stories",
        linkLabel: "View case study",
        cards: [
          {
            slug: "hobfit",
            brand: "Hobfit",
            sector: "Lead generation for fitness and gyms",
            cardMetric: "3.8x Return On Ad Spend · Profit of more than ₹28L",
            summary:
              "Using Meta Ads optimised for true gym members rather than low cost clicks, a Shark Tank India fitness brand increased its ROAS to 3.8x and made profits in excess of ₹28L.",
          },
          {
            slug: "nmims",
            brand: "NMIMS",
            sector: "Lead generation for Online MBA",
            cardMetric: "NMIMS Online MBA",
            summary:
              "Career development and application were key themes within online MBA adverts. Client data indicated that this produced higher quality leads, reduced inefficient expenditure and provided a clearer understanding of how this influenced revenues.",
          },
          {
            slug: "reliance-animation",
            brand: "Reliance Animation",
            sector: "Lead generation for EdTech course signups",
            cardMetric: "Cost of ₹1L to revenue of ₹14.5L (14x Return On Ad Spend)",
            summary:
              "Within one month, 2,645 paid clicks were received through Reliance Animation’s Google and Meta ad campaigns which produced 100+ sign-up leads. Almost 14x return was therefore generated on ad spend.",
          },
        ],
      },
      closing: {
        eyebrow: "What now?",
        title: "Would you like to see similar success to TalentZ?",
        text: "We can analyse your advertising, web page, logging and CRM data to identify where your quality lead flow might be suffering.",
      },
    },
    metrics: [
      { value: "23% → 63%", label: "Qualified leads" },
      { value: "4.8×", label: "ROI" },
      { value: "₹6.45L", label: "Revenue on ₹1.34L spend" },
    ],
    detailMetrics: [
      { value: "23% → 63%", label: "Qualified leads" },
      { value: "4.8x", label: "Return on Investment" },
      { label: "Revenue of ₹6.45L on a cost of ₹1.34L.", resultLabel: "Revenue of ₹6.45L on cost of ₹1.34L" },
    ],
    challenge:
      "Whilst wanting to expand into international markets such as Canada, TalentZ had only a 23% qualification rate for leads and they suffered from not having an efficient method to both instantly log and then respond to new leads.",
    approach: [
      "Developed highly relevant messaging for international markets.",
      "Linked leads to an WhatsApp dashboard to instantly log all new leads.",
      "Improved lead qualification so that unsuitable leads could be removed early and not require sales involvement.",
      "Continually analysed leads to further improve lead qualification levels.",
    ],
    result:
      "TalentZ improved their qualified leads to 63%. They also generated a 4.8x return on investment by achieving revenues of ₹6.45L from an advertising cost of ₹1.34L. Leads from international markets were also instantly logged onto the shared dashboard.",
    heroImage: {
      src: "/case-studies/talentz-tracker.png",
      alt: "TalentZ utilised a WhatsApp dashboard to instantly log new international leads.",
    },
    proofImages: [
      { src: "/case-studies/talentz-kratika.png", alt: "Kratika, TalentZ client" },
    ],
    datePublished: "2026-06-27",
    dateModified: "2026-11-30",
  },
  {
    slug: "reliance-animation",
    brand: "Reliance Animation",
    sector: "EdTech enrolment lead generation",
    heroEyebrow: "Reliance Animation",
    title: "Spend: ₹1L | Revenue: ₹14.5L (14x ROAS)",
    metaTitle: "Reliance Animation Case Study: 14x ROAS EdTech Leads",
    metaDescription:
      "During a 1-month period, Google and Meta lead campaigns resulted in 2,645 paid clicks and 100+ high-quality leads; providing near 14x return on ad spend.",
    summary:
      "During a 1-month period, Google and Meta lead campaigns resulted in 2,645 paid clicks and 100+ high-quality leads; providing near 14x return on ad spend.",
    cardMetric: "₹1L → ₹14.5L (14× ROAS)",
    sectionCopy: {
      challenge: { eyebrow: "The challenge", title: "Reliance Animation’s difficulties" },
      approach: { eyebrow: "What we did", title: "Methodology" },
      resultsEyebrow: "Results",
      related: {
        eyebrow: "Further results",
        title: "Further DFY case studies",
        linkLabel: "View case study",
        cards: [
          {
            slug: "hobfit",
            brand: "Hobfit",
            sector: "Fitness & gyms – lead generation",
            cardMetric: "3.8x ROAS · +₹28L profit",
            summary: "Shark Tank India’s fitness brand increased its return on ad spend to 3.8x and made +₹28L in profit by optimising Meta Ads to attract and convert real members.",
          },
          {
            slug: "nmims",
            brand: "NMIMS",
            sector: "Online MBA – lead generation",
            cardMetric: "Online MBA advertising",
            summary: "Online MBA ads highlighted career development and MBA entry. Client insights noted improved lead quality, reduced inefficient ad spend and clearer understanding of revenue effect.",
          },
          {
            slug: "talentz",
            brand: "TalentZ",
            sector: "International hiring – lead generation",
            cardMetric: "Increased high quality leads 23% → 63%",
            summary: "New international hires were automatically added to the common lead tracker. TalentZ successfully boosted their high quality leads from 23% to 63%, achieving 4.8x ROI.",
          },
        ],
      },
      closing: {
        eyebrow: "Next steps",
        title: "Would you like similar results to Reliance Animation?",
        text: "Arrange a call and we will analyse your advertising, website, analytics and CRM feedback process. We’ll then illustrate where within your lead pipeline high quality leads are being lost.",
      },
    },
    metrics: [
      { value: "≈14x", label: "ROAS" },
      { value: "₹14.5L", label: "Revenue for ₹1L spent" },
      { value: "100+", label: "Leads" },
    ],
    challenge:
      "They wanted a sustainable supply of high quality leads for their animation training, but were keen to avoid excessive ad spend.",
    approach: [
      "DFY utilised Meta and Google Search ads to measure and target demand.",
      "Ads were aimed at people who had real interest in animation training.",
      "Spend, clicks and leads were analysed to ensure ad spend was being used effectively.",
      "Emphasis was placed on receiving high quality leads.",
    ],
    result:
      "Reliance Animation’s 1-month ad campaign resulted in 2,645 paid clicks and 100+ leads. Near 14x return on ad spend was realised through converting around ₹1L in ad spend to generate ₹14.5L in revenue.",
    heroImage: {
      src: "/case-studies/reliance-proof.png",
      alt: "Reliance Animation’s Meta and Google Ads performance dashboards demonstrate how their ₹1L ad spend generated ₹14.5L in revenue (14x ROAS).",
    },
    proofImages: [],
    datePublished: "2026-06-27",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
