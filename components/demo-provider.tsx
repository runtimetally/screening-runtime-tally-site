"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode
} from "react";
import {
  auditLogEvents,
  billingProfile as initialBillingProfile,
  contacts as initialContacts,
  demoAccount,
  messageThreads as initialThreads,
  stories as initialStories
} from "@/lib/mock-data";
import type {
  Account,
  AccountRole,
  AuditLogEvent,
  BillingProfile,
  MessageDeliveryPreference,
  MessageThread,
  OutsideContact,
  StorySubmission,
  StorySubmissionStatus
} from "@/lib/types";
import { appendAuditEvent } from "@/lib/services/audit-log-service";
import {
  refillBalance,
  setAutopay,
  setLowBalanceThreshold,
  simulateBalanceAtOneDollar
} from "@/lib/services/billing-service";
import { setInsiderBlock, setOutsiderBlock } from "@/lib/services/contact-policy-service";
import {
  addInsiderResponse,
  archiveThreadFromContactView,
  sendOutsiderMessage,
  setDeliveryPreference,
  type SendRuleResult
} from "@/lib/services/messaging-service";
import {
  submitStory as submitStoryService,
  updateStoryModerationStatus
} from "@/lib/services/story-moderation-service";

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

interface DemoContextValue {
  role: AccountRole;
  account: Account;
  billingProfile: BillingProfile;
  contacts: OutsideContact[];
  threads: MessageThread[];
  stories: StorySubmission[];
  auditEvents: AuditLogEvent[];
  setRole: (role: AccountRole) => void;
  toggleAutopay: () => void;
  refill: (amountCents: number) => void;
  simulateLowBalance: () => void;
  sendLowBalanceAlert: () => void;
  changeLowBalanceThreshold: (thresholdCents: number) => void;
  changeDeliveryPreference: (threadId: string, preference: MessageDeliveryPreference) => void;
  sendMessage: (threadId: string, body: string) => SendRuleResult;
  simulateInsiderResponse: (threadId: string) => void;
  blockContact: (contactId: string, blocked: boolean) => void;
  insiderBlockContact: (contactId: string, blocked: boolean) => void;
  designateMainContact: (contactId: string) => void;
  archiveThread: (threadId: string, contactId: string) => void;
  submitStory: (story: StorySubmission) => void;
  moderateStory: (storyId: string, status: StorySubmissionStatus, note?: string) => void;
  applySupportOverride: (threadId: string) => void;
}

const DemoContext = createContext<DemoContextValue | undefined>(undefined);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<AccountRole>("payer-main-contact");
  const [account, setAccount] = useState<Account>(() => clone(demoAccount));
  const [billingProfile, setBillingProfile] = useState<BillingProfile>(() =>
    clone(initialBillingProfile)
  );
  const [contacts, setContacts] = useState<OutsideContact[]>(() => clone(initialContacts));
  const [threads, setThreads] = useState<MessageThread[]>(() => clone(initialThreads));
  const [stories, setStories] = useState<StorySubmission[]>(() => clone(initialStories));
  const [auditEvents, setAuditEvents] = useState<AuditLogEvent[]>(() => clone(auditLogEvents));

  const pushAudit = useCallback((action: string, detail: string, actor = "Demo user") => {
    setAuditEvents((events) =>
      appendAuditEvent(events, {
        accountId: demoAccount.id,
        actor,
        action,
        detail,
        sensitivity: action.includes("blocked") ? "restricted" : "standard"
      })
    );
  }, []);

  const value = useMemo<DemoContextValue>(
    () => ({
      role,
      account,
      billingProfile,
      contacts,
      threads,
      stories,
      auditEvents,
      setRole,
      toggleAutopay: () => {
        setBillingProfile((profile) => {
          const enabled = !profile.subscription.autopayEnabled;
          pushAudit(enabled ? "Autopay enabled" : "Autopay disabled", "Demo autopay toggle changed.");
          return setAutopay(profile, enabled);
        });
      },
      refill: (amountCents) => {
        setBillingProfile((profile) => refillBalance(profile, amountCents));
        pushAudit("Refill completed", `Mock refill added ${amountCents / 100} dollars.`);
      },
      simulateLowBalance: () => {
        setBillingProfile((profile) => simulateBalanceAtOneDollar(profile));
        pushAudit("Balance adjusted", "Demo balance changed to $1.00 warning state.");
      },
      sendLowBalanceAlert: () => {
        setBillingProfile((profile) => ({
          ...profile,
          lowBalanceAlert: {
            ...profile.lowBalanceAlert,
            lastSentAt: new Date().toISOString()
          }
        }));
        pushAudit("Low balance alert sent", "Mock low-balance notification sent to payer.");
      },
      changeLowBalanceThreshold: (thresholdCents) => {
        setBillingProfile((profile) => setLowBalanceThreshold(profile, thresholdCents));
        pushAudit("Low balance threshold changed", `Threshold set to ${thresholdCents / 100} dollars.`);
      },
      changeDeliveryPreference: (threadId, preference) => {
        setThreads((items) =>
          items.map((thread) =>
            thread.id === threadId ? setDeliveryPreference(thread, preference) : thread
          )
        );
        pushAudit("Message preference changed", `Delivery preference changed to ${preference}.`);
      },
      sendMessage: (threadId, body) => {
        const thread = threads.find((item) => item.id === threadId);
        if (!thread) {
          return { allowed: false, reason: "Thread not found.", consecutiveOutsiderMessages: 0 };
        }

        const contact = contacts.find((item) => item.id === thread.contactId);
        if (!contact) {
          return { allowed: false, reason: "Contact not found.", consecutiveOutsiderMessages: 0 };
        }

        const { thread: nextThread, result } = sendOutsiderMessage(thread, contact, body);
        if (result.allowed) {
          setThreads((items) => items.map((item) => (item.id === threadId ? nextThread : item)));
          pushAudit("Message sent", "Mock outsider message added to thread.");
        }
        return result;
      },
      simulateInsiderResponse: (threadId) => {
        setThreads((items) =>
          items.map((thread) => (thread.id === threadId ? addInsiderResponse(thread) : thread))
        );
        pushAudit("Insider response simulated", "Message throttle reset by simulated response.");
      },
      blockContact: (contactId, blocked) => {
        setContacts((items) =>
          items.map((contact) =>
            contact.id === contactId ? setOutsiderBlock(contact, blocked) : contact
          )
        );
        pushAudit(
          blocked ? "Contact blocked" : "Contact unblocked",
          blocked
            ? "Messages and notifications paused for this contact."
            : "Contact restored for demo communication."
        );
      },
      insiderBlockContact: (contactId, blocked) => {
        setContacts((items) =>
          items.map((contact) =>
            contact.id === contactId ? setInsiderBlock(contact, blocked) : contact
          )
        );
        pushAudit(
          blocked ? "Insider-side contact hidden" : "Insider-side contact restored",
          "Insider demo contact control changed."
        );
      },
      designateMainContact: (contactId) => {
        setAccount((current) => ({ ...current, mainContactId: contactId }));
        setContacts((items) =>
          items.map((contact) => ({ ...contact, isMainContact: contact.id === contactId }))
        );
        const nextMain = contacts.find((contact) => contact.id === contactId);
        pushAudit("Main contact changed", `${nextMain?.displayName ?? "Contact"} set as main contact.`);
      },
      archiveThread: (threadId, contactId) => {
        setThreads((items) =>
          items.map((thread) =>
            thread.id === threadId ? archiveThreadFromContactView(thread, contactId) : thread
          )
        );
        pushAudit(
          "Message deleted from view",
          "Conversation removed from user view while audit/support records remain."
        );
      },
      submitStory: (story) => {
        setStories((items) => {
          const exists = items.some((item) => item.id === story.id);
          const submitted = submitStoryService(story, story);
          return exists
            ? items.map((item) => (item.id === story.id ? submitted : item))
            : [submitted, ...items];
        });
        pushAudit("Story submitted", "Story sent to moderation queue with consent confirmation.");
      },
      moderateStory: (storyId, status, note) => {
        setStories((items) =>
          items.map((story) =>
            story.id === storyId ? updateStoryModerationStatus(story, status, note) : story
          )
        );
        pushAudit(
          status === "approved" ? "Story approved" : "Story moderation updated",
          note ?? `Story status changed to ${status}.`,
          "Support demo"
        );
      },
      applySupportOverride: (threadId) => {
        setThreads((items) =>
          items.map((thread) =>
            thread.id === threadId ? { ...thread, supportOverrideActive: true } : thread
          )
        );
        pushAudit("Support override applied", "Temporary message override enabled for demo review.");
      }
    }),
    [account, auditEvents, billingProfile, contacts, pushAudit, role, stories, threads]
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error("useDemo must be used inside DemoProvider");
  }
  return context;
}
