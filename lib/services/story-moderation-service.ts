import type { StorySubmission, StorySubmissionStatus } from "@/lib/types";

export function submitStory(
  story: StorySubmission,
  updates: Pick<
    StorySubmission,
    "title" | "body" | "displayNameOption" | "relationshipType" | "consentGiven" | "mayFollowUp"
  >
): StorySubmission {
  return {
    ...story,
    ...updates,
    status: "submitted",
    updatedAt: new Date().toISOString()
  };
}

export function updateStoryModerationStatus(
  story: StorySubmission,
  status: StorySubmissionStatus,
  moderationNote?: string
): StorySubmission {
  return {
    ...story,
    status,
    moderationNote,
    updatedAt: new Date().toISOString()
  };
}

export function canPublishStory(story: StorySubmission): boolean {
  return story.status === "approved" && story.consentGiven && story.displayNameOption !== "internal_only";
}

// Future integration point: route story submissions through consent review,
// content moderation, redaction tooling, media review, and publication workflow.
