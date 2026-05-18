import type { BlockRelationship, ContactPolicyStatus, OutsideContact } from "@/lib/types";

export function contactPolicyLabel(status: ContactPolicyStatus): string {
  const labels: Record<ContactPolicyStatus, string> = {
    allowed: "Allowed",
    not_on_approved_list: "Not on approved list",
    pending_review: "Pending review",
    blocked: "Blocked"
  };
  return labels[status];
}

export function neutralUnavailableMessage(): string {
  return "This contact is currently unavailable through Corrio.";
}

export function canContactCommunicate(contact: OutsideContact): boolean {
  return (
    contact.status === "active" &&
    contact.policyStatus === "allowed" &&
    !contact.blockRelationship.outsiderBlockedInsider &&
    !contact.blockRelationship.insiderBlockedOutsider &&
    !contact.blockRelationship.supportHidden
  );
}

export function setOutsiderBlock(contact: OutsideContact, blocked: boolean): OutsideContact {
  const blockRelationship: BlockRelationship = {
    ...contact.blockRelationship,
    outsiderBlockedInsider: blocked,
    supportHidden: blocked,
    updatedAt: new Date().toISOString()
  };

  return {
    ...contact,
    status: blocked ? "blocked" : "active",
    policyStatus: blocked ? "blocked" : "allowed",
    blockRelationship
  };
}

export function setInsiderBlock(contact: OutsideContact, blocked: boolean): OutsideContact {
  return {
    ...contact,
    status: blocked ? "blocked" : contact.status === "blocked" ? "active" : contact.status,
    policyStatus: blocked ? "blocked" : contact.policyStatus === "blocked" ? "allowed" : contact.policyStatus,
    blockRelationship: {
      ...contact.blockRelationship,
      insiderBlockedOutsider: blocked,
      supportHidden: blocked || contact.blockRelationship.outsiderBlockedInsider,
      updatedAt: new Date().toISOString()
    }
  };
}

// Future integration point: validate contacts against provider-specific
// approved-number/PAN rules, facility rules, reciprocal blocks, and support holds.
