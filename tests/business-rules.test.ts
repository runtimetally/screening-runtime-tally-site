import { describe, expect, it } from "vitest";
import { auditLogEvents, billingProfile, contacts, messageThreads } from "@/lib/mock-data";
import { appendAuditEvent, hasAuditRecord } from "@/lib/services/audit-log-service";
import { shouldTriggerLowBalanceAlert } from "@/lib/services/billing-service";
import {
  addInsiderResponse,
  archiveThreadFromContactView,
  canSendOutsiderMessage
} from "@/lib/services/messaging-service";

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

describe("Corrio business rules", () => {
  it("blocks an outsider after three consecutive messages", () => {
    const thread = clone(messageThreads.find((item) => item.id === "thread_miguel")!);
    const contact = clone(contacts.find((item) => item.id === "contact_miguel")!);

    const result = canSendOutsiderMessage(thread, contact, new Date("2026-04-26T12:00:00Z"));

    expect(result.allowed).toBe(false);
    expect(result.consecutiveOutsiderMessages).toBe(3);
  });

  it("allows sending after an insider response resets the throttle", () => {
    const thread = clone(messageThreads.find((item) => item.id === "thread_miguel")!);
    const contact = clone(contacts.find((item) => item.id === "contact_miguel")!);
    const resetThread = addInsiderResponse(thread, "I can reply now.", new Date("2026-04-26T12:00:00Z"));

    const result = canSendOutsiderMessage(resetThread, contact, new Date("2026-04-26T12:05:00Z"));

    expect(result.allowed).toBe(true);
    expect(result.consecutiveOutsiderMessages).toBe(0);
  });

  it("allows sending after the seven-day reset", () => {
    const thread = clone(messageThreads.find((item) => item.id === "thread_miguel")!);
    const contact = clone(contacts.find((item) => item.id === "contact_miguel")!);

    const result = canSendOutsiderMessage(thread, contact, new Date("2026-04-28T12:00:00Z"));

    expect(result.allowed).toBe(true);
  });

  it("triggers a low-balance alert at or below the configured threshold", () => {
    expect(shouldTriggerLowBalanceAlert(100, billingProfile.lowBalanceAlert)).toBe(true);
    expect(shouldTriggerLowBalanceAlert(99, billingProfile.lowBalanceAlert)).toBe(true);
    expect(shouldTriggerLowBalanceAlert(101, billingProfile.lowBalanceAlert)).toBe(false);
  });

  it("prevents messaging when a contact is blocked", () => {
    const thread = clone(messageThreads[0]);
    const blockedContact = clone(contacts.find((item) => item.id === "contact_dana")!);

    const result = canSendOutsiderMessage(thread, blockedContact, new Date("2026-04-26T12:00:00Z"));

    expect(result.allowed).toBe(false);
    expect(result.reason).toContain("unavailable");
  });

  it("archives a thread from user view without removing messages or audit records", () => {
    const thread = clone(messageThreads[0]);
    const archivedThread = archiveThreadFromContactView(thread, "contact_sarah");
    const events = appendAuditEvent(auditLogEvents, {
      accountId: thread.accountId,
      actor: "Test user",
      action: "Message deleted from view",
      detail: "Conversation removed from user view while retained records remain.",
      sensitivity: "standard"
    });

    expect(archivedThread.messages).toHaveLength(thread.messages.length);
    expect(archivedThread.archivedForContactIds).toContain("contact_sarah");
    expect(hasAuditRecord(events, "Message deleted from view")).toBe(true);
  });
});
