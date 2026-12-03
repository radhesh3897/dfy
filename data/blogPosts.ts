export type BlogPost = {
  title: string;
  description: string;
  href: string;
  category: string;
  date: string;
  updated?: string;
};

// Single source of truth for published blog posts, newest first.
// Used by the blog index (/resources/blog) and the resources hub (/resources).
export const blogPosts: BlogPost[] = [
  {"title": "Clinic – Landing pages", "description": "Ensure your clinic landing pages reflect the service and can facilitate appointments. Combine validation, booking and attendance evaluation.", "href": "/resources/blog/clinic-landing-page-conversion", "category": "Clinic marketing", "date": "2026-10-19"},
  {"title": "Google Ads search terms – analysing clinic related searches and filtering unrequired searches", "description": "Analyse search terms for a clinic by service, location and appointment purpose. Analyse alongside a worksheet, negative keywords and conversion data.", "href": "/resources/blog/google-ads-search-terms-clinics", "category": "Google Ads", "date": "2026-10-19", "updated": "2026-12-03"},
  {"title": "Using Google Ads broad, phrase and exact match for lead generation", "description": "See how broad, phrase and exact match function. Consider the impact of search intent, Smart Bidding and negatives and how to effectively track quality in your testing.", "href": "/resources/blog/broad-phrase-exact-match-google-ads", "category": "Google Ads", "date": "2026-10-19", "updated": "2026-12-03"},
  {"title": "Top 10 WhatsApp Business API follow-up tools (India)", "description": "Select from WhatsApp Business API platforms which offer team inbox, no code, multi-channel and/or developer-led solutions. Consider the costs of subscriptions, users, automation, and messaging. Trial tools and ensure they can capture consents, update a CRM and manage unsubscribing – as well as handover to a member of staff. However, no provider can guarantee improved sales or compliance.", "href": "/resources/blog/whatsapp-business-api-tools-india", "category": "Lead nurture", "date": "2026-10-19", "updated": "2026-12-03"},
  {"title": "Google Ads vs Meta Ads for Clinics in India: Which Should You Start With?", "description": "For Indian clinics, which advertising channel should be analysed? Consider search intent, search terms, online booking and face-to-face consultation. Compare Google Search and Meta advertising.", "href": "/resources/blog/google-ads-vs-meta-ads-clinics-india", "category": "Marketing", "date": "2026-10-19", "updated": "2026-11-30"},
  {"title": "Good leads but no sales", "description": "Investigate where good quality leads are not converting. Review the sales pathway, including communication, appointments, proposals and sales. Investigate and document the issue, and allocate responsibility for implementing a solution. Consider the sales cycle.", "href": "/resources/blog/good-leads-but-no-sales", "category": "Lead quality", "date": "2026-10-19", "updated": "2026-11-30"},
  {"title": "Should you select a freelancer or agency to run your advertising?", "description": "In relation to function, expertise, cost and account ownership, analyse the pros and cons of a freelancer and an agency. Then use our recruitment checklist.", "href": "/resources/blog/freelancer-vs-marketing-agency-india", "category": "Selecting an agency", "date": "2026-10-19", "updated": "2026-12-03"},
  {"title": "Broad and interest targeting – which to choose and test", "description": "Consider buyer fit, creative, CRM and cost per qualified lead to inform your decision on which Meta audience type to test. Understand when interest, and/or broad targeting is suitable to test.", "href": "/resources/blog/broad-vs-interest-targeting-meta-ads", "category": "Meta Ads", "date": "2026-10-19", "updated": "2026-11-30"},
  {
    title: "How to choose a B2B Meta Ads agency – 6 key questions",
    description:
      "Here are 6 questions to ask potential B2B Meta Ads agencies along with ideal responses and pricing information.",
    href: "/resources/blog/how-to-choose-b2b-meta-ads-agency-india",
    category: "Agency",
    date: "2026-06-27",
    updated: "2026-12-03",
  },
  {
    title: "Meta Ads Agency Cost",
    description:
      "Outline elements of a quote and then detail a rupee budget. Compare different ways of charging and use an example. Also, refer to an essential quote content list.",
    href: "/resources/blog/b2b-meta-ads-agency-cost-india",
    category: "Agency selection",
    date: "2026-06-27",
    updated: "2026-10-19",
  },
  {
    title: "Qualified Leads vs Cost Per Lead for B2B",
    description:
      "Understand cost per lead (CPL), cost per qualified lead (CPQL) and customer acquisition cost (CAC). Alongside formulae, there is a rupee example and a B2B report template for assessing lead quality.",
    href: "/resources/blog/qualified-leads-vs-cost-per-lead-b2b",
    category: "Quality leads",
    date: "2026-06-27",
    updated: "2026-10-18",
  },
  {
    title: "How to Measure Marketing Agency Performance",
    description:
      "Learn how to measure marketing agency performance: the KPIs that map to revenue, the right review cadence, 30/60/90-day expectations, and reporting red flags.",
    href: "/resources/blog/how-to-measure-marketing-agency-performance",
    category: "Agency management",
    date: "2026-06-27",
    updated: "2026-10-18",
  },
  {
    title: "Metas Ads – 6 warning signs",
    description:
      "Warning signs include a sole focus on cost per lead (CPL), the desire to take control of your Meta ad account or Business Manager, the absence of CRM integration, a specified lead generation figure and untested third party creatives. Demand clarity on roles, information and proof.",
    href: "/resources/blog/meta-ads-agency-red-flags",
    category: "Selecting an agency",
    date: "2026-06-27",
    updated: "2026-12-03",
  },
  {
    title: "Why does your B2B advertising agency need industry experience?",
    description:
      "This article discusses when industry experience is useful, and where a sound process is more important. In addition, it explains how to assess an agency’s industry awareness.",
    href: "/resources/blog/does-your-b2b-ads-agency-need-industry-experience",
    category: "Employing an agency",
    date: "2026-06-27",
    updated: "2026-12-03",
  },
  {
    title: "CRM Based Meta Ads Optimisation – Why agencies should focus on sales not leads",
    description:
      "Meta ads can be optimised based on sales. Rather than maximising form fills, the algorithm identifies who is likely to buy. Here is why and how.",
    href: "/resources/blog/crm-based-optimization-meta-ads-b2b",
    category: "CRM & tracking",
    date: "2026-06-27",
    updated: "2026-12-03",
  },
  {
    title: "Evaluate your marketing agencies’ case studies and results",
    description:
      "A number of areas must be considered when reviewing case studies. Consider what changed and what was then realised as a result. Also establish how representative the client is of your own business. Even large numbers require interpretation.",
    href: "/resources/blog/how-to-evaluate-marketing-agency-case-studies",
    category: "Agency Selection",
    date: "2026-06-28",
    updated: "2026-12-03",
  },
  {
    title: "What Media Buying Expertise Looks Like in an Agency",
    description:
      "What media buying expertise actually looks like in a B2B ads agency: campaign structure, conversion tracking depth, creative testing, and how to test it in a call.",
    href: "/resources/blog/media-buying-expertise-b2b-ads-agency",
    category: "Agency selection",
    date: "2026-06-28",
    updated: "2026-10-18",
  },
  {
    title: "Full-Service vs Ads-Only Marketing Agency",
    description:
      "Full service vs ads only agency, explained honestly. Lead quality is a system, so an ads-only agency cannot fix leaks on the page or in your CRM.",
    href: "/resources/blog/full-service-vs-ads-only-marketing-agency",
    category: "Agency selection",
    date: "2026-06-28",
    updated: "2026-10-18",
  },
  {
    title: "Deal Size and Sales Cycle: Choosing an Agency",
    description:
      "Your deal size and B2B sales cycle should decide your marketing agency choice. Why high-ticket, long-cycle accounts need pipeline tracking, not same-day ROAS.",
    href: "/resources/blog/deal-size-sales-cycle-choosing-agency",
    category: "Agency selection",
    date: "2026-06-28",
    updated: "2026-10-18",
  },
  {
    title: "Are Google and Meta agency partnership badges important?",
    description:
      "This section explains what the Meta Business Partner and Google Partner badges mean and how agencies can become partners. It also describes what is and isn’t covered by these partnerships and gives tips for how to utilise them.",
    href: "/resources/blog/do-meta-google-partner-badges-matter",
    category: "Agency Partnerships",
    date: "2026-06-28",
    updated: "2026-12-03",
  },
  {
    title: "Real Estate Lead Generation in India: Qualified Buyer Leads",
    description:
      "Real estate lead generation in India done right: how to get qualified buyer leads from Meta and Google Ads, qualify them early, and book more site visits.",
    href: "/resources/blog/real-estate-lead-generation-india",
    category: "Real estate",
    date: "2026-06-27",
    updated: "2026-10-18",
  },
  {
    title: "B2B SaaS Lead Generation in India: Demos That Close",
    description:
      "B2B SaaS lead generation in India: how to get demos that actually close, qualify trials before sales chases them, and connect ad spend to pipeline.",
    href: "/resources/blog/b2b-saas-lead-generation-india",
    category: "B2B SaaS",
    date: "2026-06-27",
    updated: "2026-10-18",
  },
  {
    title: "Interior Design Lead Generation in India: Better Project Leads",
    description:
      "Interior design lead generation in India: how to attract higher-value project enquiries from Meta and Google Ads, qualify on budget, and win more consultations.",
    href: "/resources/blog/interior-design-lead-generation-india",
    category: "Interior design",
    date: "2026-06-27",
    updated: "2026-10-18",
  },
  {
    title: "WhatsApp lead nurturing for service providers",
    description:
      "WhatsApp can be used effectively by Indian service providers to help follow up with enquirers. Discover how to create a WhatsApp lead nurturing programme to turn advertising leads into appointments.",
    href: "/resources/blog/whatsapp-lead-nurture-service-businesses",
    category: "Lead nurture",
    date: "2026-06-20",
    updated: "2026-12-03",
  },
  {
    title: "Landing Page Conversion rates for Indian service sector businesses",
    description:
      "Find out what your ideal landing page conversion rate is and how to boost yours if it falls short for businesses in India who use paid digital advertising.",
    href: "/resources/blog/landing-page-conversion-rate-service-businesses",
    category: "Landing page CRO",
    date: "2026-06-20",
    updated: "2026-12-03",
  },
  {
    title: "Creating a closed loop for service companies using online adverts",
    description:
      "Most service companies that advertise online do not currently have a closed loop CRM. Below shows how to create this so that advertising can analyse and learn from actual selling success and not just form fills.",
    href: "/resources/blog/crm-tracking-setup-for-service-businesses",
    category: "CRM & tracking",
    date: "2026-06-20",
    updated: "2026-12-03",
  },
  {
    title: "How to improve lead quality from Meta Ads",
    description:
      "Generally, issues around lead quality can be resolved. In India, there are key ways to improve lead quality for B2B service providers.",
    href: "/resources/blog/how-to-improve-lead-quality-meta-ads",
    category: "Meta Ads",
    date: "2026-06-13",
    updated: "2026-10-18",
  },
  {
    title: "B2B lead generation benchmarks – India 2026",
    description:
      "What is considered a good cost per lead and conversion rate for B2B lead generation? Which costs are relevant in different sectors and how can robust comparisons be made. A reference can be helpful, but will not dictate what a B2B campaign should aim to achieve in India.",
    href: "/resources/blog/b2b-lead-generation-benchmarks-india",
    category: "Benchmarks",
    date: "2026-06-13",
    updated: "2026-10-18",
  },
  {
    title: "Comparing Meta Ads and Google Ads for generating business-to-business leads in India",
    description:
      "Both Meta and Google Ads are utilised differently to create B2B leads. Decide which (or both) channels best suit your business depending on market demand, product/service suitability and the economic model for qualifying clients. There isn’t one ‘best’ universal option.",
    href: "/resources/blog/meta-ads-vs-google-ads-b2b-india",
    category: "Channel insights",
    date: "2026-06-13",
    updated: "2026-12-03",
  },
];

export function formatPostDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

// Curated reading paths connect budgeting, qualification, and follow-up topics.
// These are ordinary server-rendered links, including to less-discovered guides.
export const relatedArticleSlugs: Record<string, string[]> = {
  "clinic-landing-page-conversion": ["google-ads-search-terms-clinics", "google-ads-vs-meta-ads-clinics-india", "landing-page-conversion-rate-service-businesses"],
  "google-ads-search-terms-clinics": ["clinic-landing-page-conversion", "broad-phrase-exact-match-google-ads", "google-ads-vs-meta-ads-clinics-india"],
  "broad-phrase-exact-match-google-ads": ["google-ads-search-terms-clinics", "qualified-leads-vs-cost-per-lead-b2b", "broad-vs-interest-targeting-meta-ads"],
  "whatsapp-business-api-tools-india": ["whatsapp-lead-nurture-service-businesses", "crm-tracking-setup-for-service-businesses", "good-leads-but-no-sales"],
  "google-ads-vs-meta-ads-clinics-india": ["clinic-landing-page-conversion", "google-ads-search-terms-clinics", "meta-ads-vs-google-ads-b2b-india"],
  "good-leads-but-no-sales": ["qualified-leads-vs-cost-per-lead-b2b", "whatsapp-lead-nurture-service-businesses", "crm-tracking-setup-for-service-businesses"],
  "freelancer-vs-marketing-agency-india": ["full-service-vs-ads-only-marketing-agency", "how-to-choose-b2b-meta-ads-agency-india", "b2b-meta-ads-agency-cost-india"],
  "broad-vs-interest-targeting-meta-ads": ["how-to-improve-lead-quality-meta-ads", "crm-based-optimization-meta-ads-b2b", "qualified-leads-vs-cost-per-lead-b2b"],
  "b2b-meta-ads-agency-cost-india": ["meta-ads-vs-google-ads-b2b-india", "landing-page-conversion-rate-service-businesses", "how-to-improve-lead-quality-meta-ads"],
  "qualified-leads-vs-cost-per-lead-b2b": ["how-to-improve-lead-quality-meta-ads", "b2b-saas-lead-generation-india", "whatsapp-lead-nurture-service-businesses"],
  "b2b-lead-generation-benchmarks-india": ["b2b-saas-lead-generation-india", "meta-ads-vs-google-ads-b2b-india", "landing-page-conversion-rate-service-businesses"],
  "crm-based-optimization-meta-ads-b2b": ["whatsapp-lead-nurture-service-businesses", "how-to-improve-lead-quality-meta-ads", "crm-tracking-setup-for-service-businesses"],
  "how-to-choose-b2b-meta-ads-agency-india": ["freelancer-vs-marketing-agency-india", "b2b-meta-ads-agency-cost-india", "b2b-saas-lead-generation-india"],
  "how-to-improve-lead-quality-meta-ads": ["broad-vs-interest-targeting-meta-ads", "good-leads-but-no-sales", "qualified-leads-vs-cost-per-lead-b2b"],
  "b2b-saas-lead-generation-india": ["b2b-lead-generation-benchmarks-india", "meta-ads-vs-google-ads-b2b-india", "crm-based-optimization-meta-ads-b2b"],
  "meta-ads-vs-google-ads-b2b-india": ["broad-phrase-exact-match-google-ads", "google-ads-vs-meta-ads-clinics-india", "b2b-saas-lead-generation-india"],
  "landing-page-conversion-rate-service-businesses": ["clinic-landing-page-conversion", "qualified-leads-vs-cost-per-lead-b2b", "whatsapp-lead-nurture-service-businesses"],
  "whatsapp-lead-nurture-service-businesses": ["whatsapp-business-api-tools-india", "crm-tracking-setup-for-service-businesses", "good-leads-but-no-sales"],
};
