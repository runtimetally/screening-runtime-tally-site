import type {
  Account,
  AuditLogEvent,
  BillingProfile,
  FacilityAvailability,
  FaqItem,
  MessageThread,
  OutsideContact,
  StorySubmission,
  SupportTicket,
  User
} from "@/lib/types";

export const demoUsers: User[] = [
  {
    id: "user_sarah",
    name: "Sarah Martinez",
    email: "sarah@example.com",
    role: "payer-main-contact",
    socialProviders: ["google"]
  },
  {
    id: "user_miguel",
    name: "Miguel Reyes",
    email: "miguel@example.com",
    role: "additional-contact"
  },
  {
    id: "user_support",
    name: "Corrio Support",
    email: "support-demo@corrio.example",
    role: "support-admin"
  }
];

export const demoAccount: Account = {
  id: "acct_1001",
  userId: "user_sarah",
  role: "payer-main-contact",
  corrioNumber: {
    id: "corrio_5550108",
    phoneNumber: "(415) 555-0108",
    status: "active",
    assignedAt: "2026-03-08"
  },
  insider: {
    id: "insider_eli",
    displayName: "Eli M.",
    nickname: "Eli",
    facilityName: "North Valley Facility",
    providerName: "Demo Provider Network",
    docPanReference: "PAN demo ending 42"
  },
  mainContactId: "contact_sarah",
  contactIds: ["contact_sarah", "contact_miguel", "contact_dana", "contact_priya"],
  billingProfileId: "billing_1001",
  supportTicketIds: ["ticket_001"],
  storySubmissionIds: ["story_family-routine"],
  createdAt: "2026-03-08"
};

export const contacts: OutsideContact[] = [
  {
    id: "contact_sarah",
    name: "Sarah Martinez",
    displayName: "Sarah",
    relationshipType: "Sister",
    phone: "(415) 555-0141",
    email: "sarah@example.com",
    isMainContact: true,
    status: "active",
    policyStatus: "allowed",
    blockRelationship: {
      outsiderBlockedInsider: false,
      insiderBlockedOutsider: false,
      supportHidden: false
    },
    notificationPreferences: {
      lowBalance: true,
      newTranscript: true,
      billingReceipt: true
    }
  },
  {
    id: "contact_miguel",
    name: "Miguel Reyes",
    displayName: "Miguel",
    relationshipType: "Friend",
    phone: "(415) 555-0198",
    email: "miguel@example.com",
    isMainContact: false,
    status: "active",
    policyStatus: "allowed",
    blockRelationship: {
      outsiderBlockedInsider: false,
      insiderBlockedOutsider: false,
      supportHidden: false
    },
    notificationPreferences: {
      lowBalance: false,
      newTranscript: true,
      billingReceipt: false
    }
  },
  {
    id: "contact_dana",
    name: "Dana L.",
    displayName: "Dana",
    relationshipType: "Cousin",
    phone: "(415) 555-0160",
    isMainContact: false,
    status: "blocked",
    policyStatus: "blocked",
    blockRelationship: {
      outsiderBlockedInsider: true,
      insiderBlockedOutsider: false,
      supportHidden: true,
      updatedAt: "2026-04-10T15:30:00Z"
    },
    notificationPreferences: {
      lowBalance: false,
      newTranscript: false,
      billingReceipt: false
    }
  },
  {
    id: "contact_priya",
    name: "Priya A.",
    displayName: "Priya",
    relationshipType: "Aunt",
    phone: "(415) 555-0129",
    email: "priya@example.com",
    isMainContact: false,
    status: "pending_approval",
    policyStatus: "pending_review",
    blockRelationship: {
      outsiderBlockedInsider: false,
      insiderBlockedOutsider: false,
      supportHidden: false
    },
    notificationPreferences: {
      lowBalance: false,
      newTranscript: true,
      billingReceipt: false
    }
  }
];

export const billingProfile: BillingProfile = {
  id: "billing_1001",
  accountId: demoAccount.id,
  balanceCents: 425,
  failedPaymentRecoveryActive: true,
  lowBalanceAlert: {
    thresholdCents: 100,
    notifyPayerAtThreshold: true,
    lastSentAt: "2026-04-18T18:05:00Z"
  },
  subscription: {
    id: "sub_corrio_number",
    status: "active",
    amountCents: 899,
    interval: "monthly",
    nextBillingDate: "2026-05-05",
    autopayEnabled: true
  },
  paymentMethods: [
    {
      id: "pm_visa_4242",
      label: "Sarah's Visa",
      brand: "Visa",
      last4: "4242",
      expiresAt: "09/28",
      status: "active"
    },
    {
      id: "pm_mc_1881",
      label: "Backup card",
      brand: "Mastercard",
      last4: "1881",
      expiresAt: "01/27",
      status: "needs_update"
    }
  ],
  refillHistory: [
    {
      id: "refill_004",
      amountCents: 1500,
      status: "succeeded",
      createdAt: "2026-04-18T18:03:00Z",
      paymentMethodId: "pm_visa_4242",
      receiptUrl: "#receipt-placeholder"
    },
    {
      id: "refill_003",
      amountCents: 1000,
      status: "failed",
      createdAt: "2026-04-04T16:12:00Z",
      paymentMethodId: "pm_mc_1881"
    },
    {
      id: "refill_002",
      amountCents: 2500,
      status: "succeeded",
      createdAt: "2026-03-21T19:45:00Z",
      paymentMethodId: "pm_visa_4242",
      receiptUrl: "#receipt-placeholder"
    }
  ]
};

export const messageThreads: MessageThread[] = [
  {
    id: "thread_sarah",
    accountId: demoAccount.id,
    contactId: "contact_sarah",
    title: "Sarah and Eli",
    deliveryPreference: "full_transcript_sms",
    archivedForContactIds: [],
    supportOverrideActive: false,
    weeklyResetAt: "2026-05-01T15:00:00Z",
    messages: [
      {
        id: "msg_001",
        threadId: "thread_sarah",
        sender: "insider",
        body: "I got your message. Tell Mom I love her.",
        transcript:
          "I got your message. Tell Mom I love her. I will call again after work detail.",
        audioUrl: "#audio-placeholder",
        transcriptConfidence: 0.91,
        createdAt: "2026-04-24T17:30:00Z"
      },
      {
        id: "msg_002",
        threadId: "thread_sarah",
        sender: "outsider",
        body: "We heard you. I added funds and will keep the phone nearby.",
        createdAt: "2026-04-24T18:02:00Z"
      },
      {
        id: "msg_003",
        threadId: "thread_sarah",
        sender: "outsider",
        body: "Maya's game is Saturday. She wants you to know she kept practicing.",
        createdAt: "2026-04-25T20:08:00Z"
      }
    ]
  },
  {
    id: "thread_miguel",
    accountId: demoAccount.id,
    contactId: "contact_miguel",
    title: "Miguel and Eli",
    deliveryPreference: "notification_only",
    archivedForContactIds: [],
    supportOverrideActive: false,
    weeklyResetAt: "2026-04-27T20:08:00Z",
    messages: [
      {
        id: "msg_004",
        threadId: "thread_miguel",
        sender: "outsider",
        body: "Thinking of you today.",
        createdAt: "2026-04-20T20:08:00Z"
      },
      {
        id: "msg_005",
        threadId: "thread_miguel",
        sender: "outsider",
        body: "I sent the address update to Sarah.",
        createdAt: "2026-04-21T20:08:00Z"
      },
      {
        id: "msg_006",
        threadId: "thread_miguel",
        sender: "outsider",
        body: "We are here when you can reply.",
        createdAt: "2026-04-22T20:08:00Z"
      }
    ]
  }
];

export const stories: StorySubmission[] = [
  {
    id: "story_family-routine",
    accountId: demoAccount.id,
    slug: "keeping-a-family-routine",
    title: "Keeping a family routine",
    body:
      "Short messages helped our family keep a weekly rhythm. We could share school updates, reminders, and ordinary encouragement without waiting for everything to line up perfectly.",
    displayNameOption: "first_name",
    publicDisplayName: "Sarah",
    relationshipType: "Sister",
    consentGiven: true,
    mayFollowUp: true,
    status: "approved",
    moderationNote: "Approved with first-name-only display.",
    createdAt: "2026-04-01T12:00:00Z",
    updatedAt: "2026-04-12T12:00:00Z"
  },
  {
    id: "story_small-updates",
    accountId: demoAccount.id,
    slug: "small-updates-mattered",
    title: "The small updates mattered",
    body:
      "A balance alert prevented missed calls during a difficult week. The account tools made it easier for our family to coordinate support.",
    displayNameOption: "anonymous",
    publicDisplayName: "Anonymous family member",
    relationshipType: "Parent",
    consentGiven: true,
    mayFollowUp: false,
    status: "approved",
    createdAt: "2026-03-20T12:00:00Z",
    updatedAt: "2026-03-25T12:00:00Z"
  },
  {
    id: "story_under_review",
    accountId: demoAccount.id,
    slug: "weekend-checkins",
    title: "Weekend check-ins",
    body:
      "Draft story used in the admin moderation demo. It is not public until a reviewer confirms consent and removes sensitive details.",
    displayNameOption: "internal_only",
    publicDisplayName: "Internal review",
    relationshipType: "Friend",
    consentGiven: true,
    mayFollowUp: true,
    status: "under_review",
    createdAt: "2026-04-24T12:00:00Z",
    updatedAt: "2026-04-24T12:00:00Z"
  }
];

export const supportTickets: SupportTicket[] = [
  {
    id: "ticket_001",
    accountId: demoAccount.id,
    subject: "Payment method update needed",
    status: "waiting_on_customer",
    priority: "normal",
    updatedAt: "2026-04-22T14:45:00Z"
  }
];

export const auditLogEvents: AuditLogEvent[] = [
  {
    id: "audit_001",
    accountId: demoAccount.id,
    actor: "Sarah Martinez",
    action: "Account created",
    detail: "Demo account opened and Corrio number assigned.",
    createdAt: "2026-03-08T18:00:00Z",
    sensitivity: "standard"
  },
  {
    id: "audit_002",
    accountId: demoAccount.id,
    actor: "Sarah Martinez",
    action: "Autopay enabled",
    detail: "Monthly Corrio number subscription autopay enabled.",
    createdAt: "2026-03-08T18:08:00Z",
    sensitivity: "standard"
  },
  {
    id: "audit_003",
    accountId: demoAccount.id,
    actor: "System",
    action: "Low balance alert sent",
    detail: "Alert sent at configured $1.00 threshold.",
    createdAt: "2026-04-18T18:05:00Z",
    sensitivity: "standard"
  },
  {
    id: "audit_004",
    accountId: demoAccount.id,
    actor: "Sarah Martinez",
    action: "Contact blocked",
    detail: "Messages and notifications paused for one contact.",
    createdAt: "2026-04-10T15:30:00Z",
    sensitivity: "restricted"
  },
  {
    id: "audit_005",
    accountId: demoAccount.id,
    actor: "Sarah Martinez",
    action: "Story submitted",
    detail: "Story sent to moderation queue with consent checkbox confirmed.",
    createdAt: "2026-04-01T12:00:00Z",
    sensitivity: "standard"
  },
  {
    id: "audit_006",
    accountId: demoAccount.id,
    actor: "Support demo",
    action: "Story approved",
    detail: "Story approved for first-name-only display.",
    createdAt: "2026-04-12T12:00:00Z",
    sensitivity: "standard"
  }
];

export const facilityAvailability: FacilityAvailability[] = [
  {
    id: "facility_north-valley",
    facilityName: "North Valley Facility",
    region: "California",
    providerName: "Demo Provider Network",
    status: "available",
    note: "Prototype state only. Real availability would be verified by provider and facility rules."
  },
  {
    id: "facility_riverbend",
    facilityName: "Riverbend Correctional Center",
    region: "Oregon",
    providerName: "Partner review",
    status: "coming_soon",
    note: "Implementation planning state for demo purposes."
  },
  {
    id: "facility_lake-county",
    facilityName: "Lake County Detention Center",
    region: "Illinois",
    providerName: "Manual support review",
    status: "contact_support",
    note: "Support can help check current provider and contact rules."
  }
];

export const faqs: FaqItem[] = [
  {
    id: "faq_start_1",
    category: "Getting Started",
    question: "What is Corrio?",
    answer:
      "Corrio is a communication support platform concept for account-based voice and text-style messaging between incarcerated people and approved outside contacts."
  },
  {
    id: "faq_account_1",
    category: "Account Setup",
    question: "Do I need a real credential for this demo?",
    answer:
      "No. This prototype uses demo-only role switching and mock account data so reviewers can click through without production credentials."
  },
  {
    id: "faq_main_1",
    category: "Main Contact",
    question: "What is a main contact?",
    answer:
      "The main contact is the priority lifeline contact for account notifications, low-balance alerts, and urgent communication support."
  },
  {
    id: "faq_refill_1",
    category: "Refills & Billing",
    question: "Can I turn on autopay?",
    answer:
      "The portal demonstrates an autopay toggle, refill history, low-balance thresholds, and failed-payment recovery. Real payments would connect to a payment provider."
  },
  {
    id: "faq_messages_1",
    category: "Messages",
    question: "Can voice messages become text transcripts?",
    answer:
      "Yes, the prototype demonstrates transcript delivery preferences and confidence warnings for uncertain transcription."
  },
  {
    id: "faq_safety_1",
    category: "Safety & Blocking",
    question: "What happens when I block a contact?",
    answer:
      "Messages and notifications pause, and Corrio uses neutral language such as 'This contact is currently unavailable through Corrio.'"
  },
  {
    id: "faq_availability_1",
    category: "Facility Availability",
    question: "Does this page show real facility availability?",
    answer:
      "No. The availability checker uses mock data and does not claim actual real-world availability."
  }
];
