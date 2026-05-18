import type { BillingProfile, OutsideContact } from "@/lib/types";
import { formatMoney } from "@/lib/services/billing-service";

export function lowBalanceMessage(profile: BillingProfile, contact: OutsideContact): string {
  return `Low balance alert prepared for ${contact.displayName}: account balance is ${formatMoney(
    profile.balanceCents
  )}.`;
}

export function safeShareCopy(): string {
  return "I created a Corrio account to help our family stay connected. Social sharing is optional and never includes private account details.";
}

// Future integration point: send transactional notifications through SMS,
// email, push, and provider-approved communication channels.
