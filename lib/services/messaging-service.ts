import type { Message, MessageThread, OutsideContact } from "@/lib/types";
import { canContactCommunicate } from "@/lib/services/contact-policy-service";

export const OUTSIDER_CONSECUTIVE_LIMIT = 3;

export interface SendRuleResult {
  allowed: boolean;
  reason?: string;
  consecutiveOutsiderMessages: number;
}

export function consecutiveOutsiderMessages(thread: MessageThread): number {
  let count = 0;
  for (let index = thread.messages.length - 1; index >= 0; index -= 1) {
    const message = thread.messages[index];
    if (message.sender === "insider") {
      break;
    }
    if (message.sender === "outsider") {
      count += 1;
    }
  }
  return count;
}

export function hasWeeklyResetPassed(thread: MessageThread, now = new Date()): boolean {
  return new Date(thread.weeklyResetAt).getTime() <= now.getTime();
}

export function canSendOutsiderMessage(
  thread: MessageThread,
  contact: OutsideContact,
  now = new Date()
): SendRuleResult {
  const count = consecutiveOutsiderMessages(thread);

  if (!canContactCommunicate(contact) && !thread.supportOverrideActive) {
    return {
      allowed: false,
      consecutiveOutsiderMessages: count,
      reason: "This contact is currently unavailable through Corrio."
    };
  }

  if (thread.supportOverrideActive || hasWeeklyResetPassed(thread, now)) {
    return { allowed: true, consecutiveOutsiderMessages: count };
  }

  if (count >= OUTSIDER_CONSECUTIVE_LIMIT) {
    return {
      allowed: false,
      consecutiveOutsiderMessages: count,
      reason:
        "You've reached the message limit for now. You'll be able to send another message when your loved one responds, or when the weekly limit resets."
    };
  }

  return { allowed: true, consecutiveOutsiderMessages: count };
}

export function sendOutsiderMessage(
  thread: MessageThread,
  contact: OutsideContact,
  body: string,
  now = new Date()
): { thread: MessageThread; result: SendRuleResult } {
  const result = canSendOutsiderMessage(thread, contact, now);
  if (!result.allowed) {
    return { thread, result };
  }

  const message: Message = {
    id: `msg_${Date.now()}`,
    threadId: thread.id,
    sender: "outsider",
    body,
    createdAt: now.toISOString()
  };

  return {
    result,
    thread: {
      ...thread,
      messages: [...thread.messages, message]
    }
  };
}

export function addInsiderResponse(
  thread: MessageThread,
  body = "I heard you. I will reply again when I can.",
  now = new Date()
): MessageThread {
  const message: Message = {
    id: `msg_${Date.now()}`,
    threadId: thread.id,
    sender: "insider",
    body,
    transcript: body,
    audioUrl: "#audio-placeholder",
    transcriptConfidence: 0.88,
    createdAt: now.toISOString()
  };

  return {
    ...thread,
    messages: [...thread.messages, message]
  };
}

export function archiveThreadFromContactView(thread: MessageThread, contactId: string): MessageThread {
  return {
    ...thread,
    archivedForContactIds: Array.from(new Set([...thread.archivedForContactIds, contactId]))
  };
}

export function setDeliveryPreference(
  thread: MessageThread,
  deliveryPreference: MessageThread["deliveryPreference"]
): MessageThread {
  return {
    ...thread,
    deliveryPreference
  };
}

// Future integration point: persist messages through provider APIs, telephony
// event streams, SMS/email delivery, moderation queues, and transcript storage.
