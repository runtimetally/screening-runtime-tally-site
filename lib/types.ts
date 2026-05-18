export type AccountRole =
  | "public-visitor"
  | "registered-outsider"
  | "payer-main-contact"
  | "additional-contact"
  | "insider-simulation"
  | "support-admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: AccountRole;
  socialProviders?: Array<"google" | "facebook" | "apple">;
}

export interface CorrioNumber {
  id: string;
  phoneNumber: string;
  status: "active" | "pending" | "paused";
  assignedAt: string;
}

export interface InsiderProfile {
  id: string;
  displayName: string;
  nickname: string;
  facilityName: string;
  providerName: string;
  docPanReference?: string;
}

export type ContactStatus =
  | "active"
  | "blocked"
  | "unavailable"
  | "pending_approval";

export type ContactPolicyStatus =
  | "allowed"
  | "not_on_approved_list"
  | "pending_review"
  | "blocked";

export interface BlockRelationship {
  outsiderBlockedInsider: boolean;
  insiderBlockedOutsider: boolean;
  supportHidden: boolean;
  updatedAt?: string;
}

export interface OutsideContact {
  id: string;
  name: string;
  displayName: string;
  relationshipType: string;
  phone: string;
  email?: string;
  isMainContact: boolean;
  status: ContactStatus;
  policyStatus: ContactPolicyStatus;
  blockRelationship: BlockRelationship;
  notificationPreferences: {
    lowBalance: boolean;
    newTranscript: boolean;
    billingReceipt: boolean;
  };
}

export type MessageDeliveryPreference =
  | "full_transcript_sms"
  | "notification_only"
  | "audio_link_only"
  | "email_copy"
  | "portal_only";

export interface Message {
  id: string;
  threadId: string;
  sender: "outsider" | "insider" | "system";
  body: string;
  transcript?: string;
  audioUrl?: string;
  transcriptConfidence?: number;
  createdAt: string;
}

export interface MessageThread {
  id: string;
  accountId: string;
  contactId: string;
  title: string;
  deliveryPreference: MessageDeliveryPreference;
  messages: Message[];
  archivedForContactIds: string[];
  supportOverrideActive: boolean;
  weeklyResetAt: string;
}

export interface PaymentMethod {
  id: string;
  label: string;
  brand: string;
  last4: string;
  expiresAt: string;
  status: "active" | "expired" | "needs_update";
}

export interface Subscription {
  id: string;
  status: "active" | "paused" | "past_due" | "canceled";
  amountCents: number;
  interval: "monthly";
  nextBillingDate: string;
  autopayEnabled: boolean;
}

export interface RefillTransaction {
  id: string;
  amountCents: number;
  status: "succeeded" | "failed" | "pending";
  createdAt: string;
  paymentMethodId: string;
  receiptUrl?: string;
}

export interface LowBalanceAlert {
  thresholdCents: number;
  notifyPayerAtThreshold: boolean;
  lastSentAt?: string;
}

export interface BillingProfile {
  id: string;
  accountId: string;
  balanceCents: number;
  paymentMethods: PaymentMethod[];
  subscription: Subscription;
  refillHistory: RefillTransaction[];
  lowBalanceAlert: LowBalanceAlert;
  failedPaymentRecoveryActive: boolean;
}

export type StorySubmissionStatus =
  | "draft"
  | "submitted"
  | "under_review"
  | "approved"
  | "needs_changes"
  | "rejected";

export interface StorySubmission {
  id: string;
  accountId: string;
  slug: string;
  title: string;
  body: string;
  displayNameOption: "first_name" | "anonymous" | "internal_only";
  publicDisplayName: string;
  relationshipType: string;
  photoPlaceholder?: string;
  consentGiven: boolean;
  mayFollowUp: boolean;
  status: StorySubmissionStatus;
  moderationNote?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SupportTicket {
  id: string;
  accountId: string;
  subject: string;
  status: "open" | "waiting_on_customer" | "resolved";
  priority: "low" | "normal" | "high";
  updatedAt: string;
}

export interface AuditLogEvent {
  id: string;
  accountId: string;
  actor: string;
  action: string;
  detail: string;
  createdAt: string;
  sensitivity: "standard" | "restricted";
}

export interface Account {
  id: string;
  userId: string;
  role: AccountRole;
  corrioNumber: CorrioNumber;
  insider: InsiderProfile;
  mainContactId: string;
  contactIds: string[];
  billingProfileId: string;
  supportTicketIds: string[];
  storySubmissionIds: string[];
  createdAt: string;
}

export interface FacilityAvailability {
  id: string;
  facilityName: string;
  region: string;
  providerName: string;
  status: "available" | "coming_soon" | "contact_support";
  note: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}
