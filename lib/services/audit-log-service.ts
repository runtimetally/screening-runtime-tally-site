import type { AuditLogEvent } from "@/lib/types";

export function createAuditEvent(input: Omit<AuditLogEvent, "id" | "createdAt">): AuditLogEvent {
  return {
    ...input,
    id: `audit_${Date.now()}`,
    createdAt: new Date().toISOString()
  };
}

export function appendAuditEvent(
  events: AuditLogEvent[],
  input: Omit<AuditLogEvent, "id" | "createdAt">
): AuditLogEvent[] {
  return [createAuditEvent(input), ...events];
}

export function hasAuditRecord(events: AuditLogEvent[], action: string): boolean {
  return events.some((event) => event.action === action);
}
