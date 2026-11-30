import Link from "next/link";
import { blogPosts } from "@/data/blogPosts";
import { Section } from "@/components/Section";

type PlanningGuidesProps = {
  slugs: string[];
  title: string;
  copy?: {
    eyebrow: string;
    linkLabel: string;
    cards: Record<string, { title: string; description: string }>;
  };
};

export function PlanningGuides({ slugs, title, copy }: PlanningGuidesProps) {
  const posts = slugs.flatMap((slug) => {
    const post = blogPosts.find((post) => post.href === `/resources/blog/${slug}`);
    return post ? [{ ...post, ...copy?.cards[slug] }] : [];
  });
  return (
    <Section tone="white" eyebrow={copy?.eyebrow ?? "Planning guides"} title={title}>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {posts.map(post => (
          <Link key={post.href} href={post.href} className="rounded-[14px] border border-[#CDEECD] p-6 transition hover:bg-[#EEF8EE]">
            <h3 className="text-xl font-semibold leading-7 text-[#164E50]">{post.title}</h3>
            <p className="mt-3 text-base leading-7 text-[#465163]">{post.description}</p>
            <span className="mt-5 inline-block text-sm font-semibold text-[#164E50]">{copy?.linkLabel ?? "Read the guide →"}</span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
