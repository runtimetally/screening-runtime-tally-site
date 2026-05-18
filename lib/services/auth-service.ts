import type { AccountRole, User } from "@/lib/types";
import { demoUsers } from "@/lib/mock-data";

export const roleLabels: Record<AccountRole, string> = {
  "public-visitor": "Public visitor",
  "registered-outsider": "Registered outsider",
  "payer-main-contact": "Payer / main contact",
  "additional-contact": "Additional contact",
  "insider-simulation": "Insider view simulation",
  "support-admin": "Support/admin"
};

export function getDemoUserForRole(role: AccountRole): User {
  if (role === "support-admin") {
    return demoUsers.find((user) => user.role === "support-admin") ?? demoUsers[0];
  }

  if (role === "additional-contact") {
    return demoUsers.find((user) => user.role === "additional-contact") ?? demoUsers[0];
  }

  return { ...demoUsers[0], role };
}

export function isPrivateRole(role: AccountRole): boolean {
  return role !== "public-visitor";
}

// Future integration point: replace demo role switching with Auth0, Cognito,
// Clerk, or Corrio-owned auth backed by session cookies and MFA policies.
export function switchDemoRole(role: AccountRole): AccountRole {
  return role;
}
