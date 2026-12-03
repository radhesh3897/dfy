import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { locationPages, serviceLinks } from "@/data/locationPages";

const description =
  "Done For You enable service companies in India to obtain improved lead generation using Google & Meta advertising, websites and CRM; plus nurturing and sales reporting.";

export const metadata: Metadata = pageMetadata({
  title: "Lead Generation Company for Service Businesses in India",
  description,
  path: "/locations",
  keywords: [
    "lead generation agency India",
    "performance marketing agency India",
    "Google Ads agency India",
    "Meta Ads agency India",
    "B2B lead generation agency India",
    "landing page CRO agency India",
  ],
});

const cityCopy: Partial<Record<string, string>> = {
  delhi: "Many companies in Delhi suffer from good lead numbers but poor quality lead qualification and sales progression.",
  gurgaon: "Whilst low cost leads are not enough, companies here require good quality lead pipelines as sales processes and ticket sizes are generally larger.",
  noida: "Companies in Noida frequently struggle to integrate advertising, website and sales reports.",
  pune: "Companies in Pune require good quality paid advertising, to differentiate between light and heavy lead customers.",
  bangalore: "Alongside high levels of competition, companies here generally require enhanced creativity, website quality and lead quality.",
  mumbai: "Companies in Mumbai require good quality leads as the cost of advertising is high and therefore call out costs can become costly if leads are not suitably qualified.",
  hyderabad: "Companies in Hyderabad benefit from integrated scalable Google & Meta advertising with their CRM and sales reporting.",
  chennai: "Companies in Chennai require an organised paid advertising method to further enhance quality of conversion, not just increase website visits.",
};

const serviceCopy: Partial<Record<string, { title?: string; description: string }>> = {
  "Google Ads": { description: "Attract high-intent customers actively looking for your service." },
  "Meta Ads": { description: "Stimulate interest, experiment with creative and enhance lead quality via Meta advertising." },
  "B2B Lead Generation": { description: "Develop high quality lead pipelines." },
  "Landing Page CRO": {
    title: "Website CRO",
    description: "Improve conversion rates from paid advertising to leads.",
  },
  "CRM, Tracking & Nurture": { description: "Integrate advertising, leads, CRM and sales reports to form one reporting mechanism." },
  "Creative Strategy": { description: "Form advertising content based on customer intent, concerns and sales reports." },
};

const locationServices = serviceLinks.map((service) => ({ ...service, ...serviceCopy[service.title] }));

export default function LocationsPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema(
          "/locations",
          "Lead generation",
          description,
        )}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
        ])}
      />

      <section className="bg-[#fbfbf8] py-16 text-[#050505] sm:py-24">
        <div className="container-wide">
          <div className="max-w-4xl">
            <h1 className="text-[clamp(2.8rem,7vw,5.4rem)] font-black leading-[0.96] tracking-[-0.055em]">
              Lead generation
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#465163] sm:text-xl sm:leading-9">
              {description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/free-audit" variant="primary">Book Call</ButtonLink>
              <ButtonLink href="/results" variant="secondary">See Results</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <Section
        tone="white"
        title="Cities"
        intro="Select a city that is relevant for you. The city pages show what service sectors are offered there, common lead quality issues and the Done For You methodology applied within that city."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {locationPages.map((location) => (
            <Link
              key={location.slug}
              href={`/locations/${location.slug}`}
              className="group rounded-[14px] border border-[#dfe9dc] bg-white p-5 shadow-[0_18px_45px_rgba(5,5,5,0.05)] transition hover:-translate-y-0.5 hover:border-[#88DE7B] hover:shadow-[0_22px_55px_rgba(22,78,80,0.1)]"
            >
              <h3 className="text-2xl font-black tracking-[-0.02em] text-[#164E50]">{location.city}</h3>
              <p className="mt-3 text-sm leading-6 text-[#5f6673]">{cityCopy[location.slug] ?? location.uniqueAngle}</p>
              <span className="mt-5 inline-flex text-sm font-semibold text-[#164E50]">
                View {location.city}&gt;
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section
        tone="light"
        eyebrow="Services"
        title="National key development services."
        intro="Refer to city pages for local specifics. Refer to service pages to understand our Done For You methodology."
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {locationServices.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="rounded-[14px] border border-[#050505]/10 bg-white p-5 shadow-[0_18px_45px_rgba(5,5,5,0.05)] transition hover:-translate-y-0.5 hover:border-[#88DE7B]"
            >
              <h3 className="text-xl font-black tracking-[-0.02em]">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#4b4b4b]">{service.description}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section
        tone="white"
        eyebrow="Quality report"
        title="Lead quality must be analysable."
        intro="Done For You integrates advertising, CRM and sales reports to show which leads are most suitable for progression."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <SnapshotCard
            title="Meta Ads &amp; CRM Analysis"
            image={{ src: "/proof/meta-ads-account-snapshot.png", alt: "Meta Ads report with lead and quality information" }}
            metrics={["47% were qualified leads", "159 qualified leads", "333 total leads"]}
          />
          <SnapshotCard
            title="Google Ads &amp; Search Intent Analysis"
            metrics={["Reduced CPL", "Increased intent leads", "Greater advertising awareness"]}
          />
        </div>
      </Section>

      <CTASection
        eyebrow="Next"
        title="Would you like to analyse where your company may be losing lead quality?"
        text="Contact us to discuss your existing advertising, website, tracking and sales progression reporting."
        buttonLabel="Book Call"
        buttonHref="/free-audit"
      />
    </>
  );
}

function SnapshotCard({
  title,
  metrics,
  image,
}: {
  title: string;
  metrics: string[];
  image?: { src: string; alt: string };
}) {
  return (
    <article className="rounded-[16px] border border-[#dfe9dc] bg-white p-5 shadow-[0_18px_45px_rgba(5,5,5,0.05)]">
      <div className="rounded-[12px] border border-dashed border-[#CDEECD] bg-[#fbfbf8] p-5">
        <h3 className="text-xs font-black uppercase tracking-[0.16em] text-[#164E50]">{title}</h3>
        {image && (
          <div className="mt-5 grid min-h-[120px] place-items-center overflow-hidden rounded-[10px] bg-white">
            <Image
              src={image.src}
              alt={image.alt}
              width={760}
              height={360}
              className="h-auto max-h-[180px] w-full object-contain"
            />
          </div>
        )}
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        {metrics.map((metric) => (
          <p key={metric} className="rounded-[10px] bg-[#EEF8EE] px-3 py-2 text-center text-sm font-semibold text-[#164E50]">
            {metric}
          </p>
        ))}
      </div>
    </article>
  );
}
