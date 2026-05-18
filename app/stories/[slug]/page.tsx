import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { stories } from "@/lib/mock-data";
import { canPublishStory } from "@/lib/services/story-moderation-service";
import { Badge, CtaLink, PageHeader } from "@/components/ui";

export function generateStaticParams() {
  return stories.filter(canPublishStory).map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug && canPublishStory(item));
  return {
    title: story ? story.title : "Story",
    description: story?.body.slice(0, 140)
  };
}

export default async function StoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug && canPublishStory(item));
  if (!story) notFound();

  return (
    <section className="section">
      <div className="shell">
        <PageHeader eyebrow="Story" title={story.title}>
          Shared by {story.publicDisplayName}. Consent reviewed before publication.
        </PageHeader>
        <div className="card card-elevated">
          <Badge tone="success">Moderated and approved</Badge>
          <p className="lede">{story.body}</p>
          <p className="tiny">
            Display choice: {story.displayNameOption.replaceAll("_", " ")}. Relationship:{" "}
            {story.relationshipType}.
          </p>
        </div>
        <div className="actions">
          <CtaLink href="/stories" variant="secondary">
            Back to Stories
          </CtaLink>
          <CtaLink href="/portal/story-submission" variant="secondary">
            Share Your Story
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
