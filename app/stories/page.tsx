import type { Metadata } from "next";
import Link from "next/link";
import { stories } from "@/lib/mock-data";
import { canPublishStory } from "@/lib/services/story-moderation-service";
import { Badge, Card, CtaLink, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Stories and Impact",
  description: "Respectful Corrio story examples with consent-first moderation and privacy controls."
};

export default function StoriesPage() {
  const publicStories = stories.filter(canPublishStory);

  return (
    <section className="section">
      <div className="shell">
        <PageHeader eyebrow="Stories" title="Family stories with consent and review.">
          Stories never publish automatically. Corrio would review consent, sensitive details, and
          display preferences before publication.
        </PageHeader>
        <div className="grid grid-2">
          {publicStories.map((story) => (
            <Card key={story.id} title={story.title}>
              <Badge tone="success">Approved</Badge>
              <p className="muted">{story.body}</p>
              <p className="tiny">Shared by {story.publicDisplayName}</p>
              <Link className="button button-secondary" href={`/stories/${story.slug}`}>
                Read story
              </Link>
            </Card>
          ))}
        </div>
        <div className="actions">
          <CtaLink href="/portal/story-submission">Share Your Story</CtaLink>
        </div>
      </div>
    </section>
  );
}
