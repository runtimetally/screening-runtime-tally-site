import type { Message } from "@/lib/types";

export function transcriptConfidenceLabel(message: Message): string | null {
  if (message.transcriptConfidence === undefined) {
    return null;
  }

  if (message.transcriptConfidence < 0.82) {
    return "Transcript confidence is low. Please listen to the audio before relying on this text.";
  }

  if (message.transcriptConfidence < 0.9) {
    return "Transcript confidence is moderate. A few words may need review.";
  }

  return null;
}

// Future integration point: connect to speech-to-text processing, human review,
// confidence scoring, redaction, and provider-approved delivery settings.
