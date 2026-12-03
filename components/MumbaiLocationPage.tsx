import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import type { LocationPage } from "@/data/locationPages";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import "./mumbai-location.css";

const path = "/locations/mumbai";

const services = [
  {
    title: "Google Ads",
    href: "/services/google-ads",
    description: "Identify highly motivated people who are currently searching for your service.",
  },
  {
    title: "Meta Ads",
    href: "/services/meta-ads",
    description: "Generate interest, test different ad creatives and improve lead quality through paid social.",
  },
  {
    title: "B2B Lead Generation",
    href: "/b2b-lead-generation-agency",
    description: "Build a pipeline of qualified leads your sales team can follow up with.",
  },
  {
    title: "Landing Page Conversion Rate Optimisation",
    href: "/services/landing-page-cro",
    description: "Convert more of your paid advertising visitors into quality leads.",
  },
  {
    title: "CRM, Tracking & Nurture",
    href: "/services/crm-tracking-nurture",
    description: "Connect advertising, leads, CRM and follow-up so sales feedback can guide campaign decisions.",
  },
  {
    title: "Creative Strategy",
    href: "/services/creative-strategy",
    description: "Design ads around what motivates customers, their concerns and what your sales team learns.",
  },
];

const processSteps = [
  {
    title: "Analysis",
    text: "Investigate areas within advertising, landing pages, tracking and follow-up that are affecting lead quality.",
  },
  {
    title: "Strategy",
    text: "Define the target customer, offer and advertising channels. Agree on what makes a lead qualified and what counts as a conversion.",
  },
  {
    title: "Development",
    text: "Build or refine campaigns, creative, landing pages, tracking and nurture workflows.",
  },
  {
    title: "Refinement",
    text: "Use sales feedback and CRM data each week to improve lead quality.",
  },
];

export function MumbaiLocationPage({ location }: { location: LocationPage }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            webPageSchema(path, "Lead Generation Agency in Mumbai", "Done For You lead generation services for Mumbai service businesses."),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Locations", path: "/locations" },
              { name: "Mumbai", path },
            ]),
            faqSchema(location.faqs),
            serviceSchema({
              name: "B2B Lead Generation in Mumbai",
              description: "Meta Ads and Google Ads management for service businesses in Mumbai.",
              path,
              serviceType: "B2B lead generation",
              areaServed: "Mumbai",
            }),
          ],
        }}
      />

      <section className="mumbai-hero">
        <div className="container-wide mumbai-hero-grid">
          <div>
            <p className="eyebrow eyebrow-default">Mumbai</p>
            <h1>Lead Generation Agency for Service Businesses in Mumbai</h1>
            <p className="mumbai-intro">
              DFY helps service businesses in Mumbai improve lead quality through Google and Meta advertising, landing pages, CRM, nurturing and sales feedback.
            </p>
            <div className="mumbai-actions">
              <Link href="/free-audit" className="mumbai-button">Book a Call</Link>
              <Link href="/results" className="mumbai-button mumbai-button-light">View Results</Link>
            </div>
          </div>
          <aside className="mumbai-card">
            <p className="eyebrow eyebrow-default">Local focus</p>
            <p className="mumbai-lead">Quality is key for Mumbai companies as high advertising costs make poor-quality leads expensive to follow up.</p>
            <p>A Mumbai lead generation agency should report both campaign volume and lead quality.</p>
          </aside>
        </div>
      </section>

      <MumbaiSection eyebrow="Lead quality" title="Why Mumbai companies find lead quality difficult">
        <div className="mumbai-context">
          {location.context.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <ol className="mumbai-grid mumbai-grid-three mumbai-steps">
          {location.problems.map((problem) => (
            <li key={problem.title}>
              <h3>{problem.title}</h3>
              <p>{problem.text}</p>
            </li>
          ))}
        </ol>
      </MumbaiSection>

      <MumbaiSection tone="light" eyebrow="Services" title="Growth services for Mumbai service businesses">
        <div className="mumbai-grid mumbai-grid-three mumbai-services">
          {services.map((service) => (
            <Link key={service.href} href={service.href} prefetch={false}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </Link>
          ))}
        </div>
      </MumbaiSection>

      <MumbaiSection
        eyebrow="Evidence of success"
        title="Evidence that lead quality can be analysed"
        intro="By connecting advertising, CRM and sales feedback, DFY helps Mumbai companies recognise which leads are worth following up."
      >
        <div className="mumbai-grid mumbai-grid-two">
          <article className="mumbai-card">
            <h3>Meta Ads and CRM analysis</h3>
            <Image
              src="/proof/meta-ads-account-snapshot.png"
              alt="Meta Ads dashboard showing leads and qualification counts"
              width={760}
              height={360}
              className="mumbai-proof-image"
            />
            <ul className="mumbai-tags">
              <li>Approximately 48% were qualified</li>
              <li>159 qualified leads</li>
              <li>333 leads</li>
            </ul>
            <p>This anonymised snapshot omits the campaign dates, sector, location and the criteria used for lead qualification.</p>
          </article>
          <article className="mumbai-card">
            <p className="eyebrow eyebrow-default">Google Search and Meta Ads</p>
            <h3>Reliance Animation enrolment campaign</h3>
            <p>Within one month, this animation training campaign produced 100+ leads from 2,645 paid ad clicks. These figures cover the combined Google Search and Meta Ads campaign.</p>
            <Link prefetch={false} className="mumbai-link" href="/results/reliance-animation">View the Reliance Animation case study</Link>
          </article>
        </div>
      </MumbaiSection>

      <MumbaiSection tone="light" eyebrow="DFY system" title="How DFY improves lead quality in Mumbai">
        <ol className="mumbai-grid mumbai-grid-three mumbai-system">
          {location.processNotes.map((note) => <li key={note}>{note}</li>)}
        </ol>
      </MumbaiSection>

      <MumbaiSection eyebrow="Industries" title="The industries we assist in Mumbai">
        <ul className="mumbai-tags">
          {location.sectors.map((industry) => <li key={industry}>{industry}</li>)}
        </ul>
      </MumbaiSection>

      <MumbaiSection tone="light" eyebrow="Process" title="DFY’s process for Mumbai service companies">
        <ol className="mumbai-grid mumbai-grid-four mumbai-steps">
          {processSteps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </MumbaiSection>

      <MumbaiSection eyebrow="FAQs" title="Common questions about Mumbai lead generation">
        <div className="mumbai-faqs">
          {location.faqs.map((faq) => (
            <article key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
              {faq.serviceHref && (
                <Link prefetch={false} href={faq.serviceHref}>
                  {services.find((service) => service.href === faq.serviceHref)?.title}
                </Link>
              )}
              {faq.question === location.faqs[0].question && (
                <Link prefetch={false} href="/b2b-lead-generation-agency#weekly-lead-generation-report">
                  View a sample weekly lead generation report
                </Link>
              )}
            </article>
          ))}
        </div>
        <div className="mumbai-faq-links">
          <Link prefetch={false} className="mumbai-link" href="/b2b-lead-generation-agency">B2B Lead Generation</Link>
          <Link prefetch={false} className="mumbai-link" href="/free-audit">Free Audit</Link>
        </div>
      </MumbaiSection>

      <MumbaiSection
        tone="dark"
        eyebrow="Next step"
        title="Seeking improved lead quality for your Mumbai business?"
        intro="Speak to us about your advertising, landing pages, tracking and follow-up. We’ll identify where lead quality could improve and recommend what to tackle first."
      >
        <Link href="/free-audit" className="mumbai-button mumbai-button-light">Book a Call</Link>
      </MumbaiSection>
    </>
  );
}

function MumbaiSection({
  eyebrow,
  title,
  intro,
  tone,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
  children: ReactNode;
}) {
  return (
    <section className="mumbai-section" data-tone={tone}>
      <div className="container-wide">
        <header>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
