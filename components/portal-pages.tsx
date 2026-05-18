"use client";

import Link from "next/link";
import { useState } from "react";
import { useDemo } from "@/components/demo-provider";
import { Alert, Badge, Card, EmptyState, Metric, PageHeader } from "@/components/ui";
import { supportTickets } from "@/lib/mock-data";
import { formatMoney, shouldTriggerLowBalanceAlert } from "@/lib/services/billing-service";
import {
  canContactCommunicate,
  contactPolicyLabel,
  neutralUnavailableMessage
} from "@/lib/services/contact-policy-service";
import {
  OUTSIDER_CONSECUTIVE_LIMIT,
  consecutiveOutsiderMessages
} from "@/lib/services/messaging-service";
import { transcriptConfidenceLabel } from "@/lib/services/transcription-service";
import type { MessageDeliveryPreference, StorySubmission } from "@/lib/types";

const deliveryLabels: Record<MessageDeliveryPreference, string> = {
  full_transcript_sms: "Full transcript by SMS",
  notification_only: "Notification only",
  audio_link_only: "Audio link only",
  email_copy: "Email copy",
  portal_only: "Portal-only"
};

function shortDate(value: string) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(
    new Date(value)
  );
}

function statusTone(status: string) {
  if (["active", "succeeded", "approved", "open"].includes(status)) return "success" as const;
  if (["failed", "blocked", "past_due", "needs_changes"].includes(status)) return "danger" as const;
  if (["pending_approval", "pending", "under_review", "waiting_on_customer"].includes(status)) {
    return "warning" as const;
  }
  return "neutral" as const;
}

export function PortalDashboard() {
  const { account, billingProfile, contacts, threads, stories } = useDemo();
  const mainContact = contacts.find((contact) => contact.id === account.mainContactId);
  const blockedContacts = contacts.filter((contact) => contact.status === "blocked");
  const ticket = supportTickets[0];
  const latestThread = threads[0];

  return (
    <>
      <PageHeader eyebrow="Account portal" title="Dashboard and account summary.">
        Review the Corrio number, balance, main contact, messages, contact status, story status,
        and support activity in one place.
      </PageHeader>
      {shouldTriggerLowBalanceAlert(billingProfile.balanceCents, billingProfile.lowBalanceAlert) ? (
        <Alert>Account balance is at or below the configured low-balance threshold.</Alert>
      ) : null}
      <div className="grid grid-4">
        <Metric label="Corrio number" value={account.corrioNumber.phoneNumber} hint="Active demo number" />
        <Metric label="Balance" value={formatMoney(billingProfile.balanceCents)} hint="Refillable account" />
        <Metric label="Main contact" value={mainContact?.displayName ?? "Not set"} hint="Lifeline contact" />
        <Metric
          label="Next billing"
          value={shortDate(billingProfile.subscription.nextBillingDate)}
          hint={billingProfile.subscription.autopayEnabled ? "Autopay on" : "Autopay off"}
        />
      </div>
      <div className="grid grid-2" style={{ marginTop: "1rem" }}>
        <Card title="Insider and provider">
          <p className="muted">
            {account.insider.nickname} at {account.insider.facilityName}
          </p>
          <p className="tiny">{account.insider.providerName}</p>
          <div className="status-row">
            <Badge tone="success">Subscription {billingProfile.subscription.status}</Badge>
            <Badge tone={billingProfile.failedPaymentRecoveryActive ? "warning" : "success"}>
              {billingProfile.failedPaymentRecoveryActive ? "Payment recovery" : "Payments current"}
            </Badge>
          </div>
        </Card>
        <Card title="Recent message">
          {latestThread ? (
            <>
              <p className="muted">
                {latestThread.messages.at(-1)?.body ?? "No recent message available."}
              </p>
              <Link className="button button-secondary" href={`/portal/messages/${latestThread.id}`}>
                Open thread
              </Link>
            </>
          ) : (
            <p className="muted">No threads yet.</p>
          )}
        </Card>
        <Card title="Recent charges">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {billingProfile.refillHistory.slice(0, 3).map((refill) => (
                  <tr key={refill.id}>
                    <td>{shortDate(refill.createdAt)}</td>
                    <td>{formatMoney(refill.amountCents)}</td>
                    <td>
                      <Badge tone={statusTone(refill.status)}>{refill.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <Card title="Contacts and support">
          <p className="muted">{contacts.length} contacts on the account.</p>
          <p className="muted">{blockedContacts.length} blocked or paused contact.</p>
          <p className="muted">Story status: {stories[0]?.status.replaceAll("_", " ")}</p>
          <p className="muted">Support ticket: {ticket.status.replaceAll("_", " ")}</p>
        </Card>
      </div>
    </>
  );
}

export function BillingPage() {
  const {
    billingProfile,
    toggleAutopay,
    refill,
    simulateLowBalance,
    sendLowBalanceAlert,
    changeLowBalanceThreshold
  } = useDemo();
  const [customAmount, setCustomAmount] = useState("20");
  const isLow = shouldTriggerLowBalanceAlert(
    billingProfile.balanceCents,
    billingProfile.lowBalanceAlert
  );

  return (
    <>
      <PageHeader eyebrow="Refill / Billing" title="Manage balance, refills, and autopay.">
        This mock form demonstrates refill amounts, payment method placeholders, failed payment
        recovery, receipts, autopay, and low-balance alert settings.
      </PageHeader>
      {isLow ? (
        <Alert>Warning: account balance is at or below {formatMoney(billingProfile.lowBalanceAlert.thresholdCents)}.</Alert>
      ) : null}
      {billingProfile.failedPaymentRecoveryActive ? (
        <Alert tone="danger">
          Backup payment method needs attention. Production recovery would collect an updated payment
          method before retrying.
        </Alert>
      ) : null}
      <div className="grid grid-2" style={{ marginTop: "1rem" }}>
        <Card title="Refill balance">
          <p className="lede">{formatMoney(billingProfile.balanceCents)}</p>
          <div className="actions">
            {[1000, 2500, 5000].map((amount) => (
              <button className="button button-secondary" type="button" onClick={() => refill(amount)} key={amount}>
                Add {formatMoney(amount)}
              </button>
            ))}
          </div>
          <label className="field" style={{ marginTop: "1rem" }}>
            <span>Custom amount</span>
            <input
              className="input"
              inputMode="decimal"
              value={customAmount}
              onChange={(event) => setCustomAmount(event.target.value)}
            />
          </label>
          <button
            className="button button-primary"
            type="button"
            onClick={() => refill(Math.max(1, Number(customAmount) || 0) * 100)}
          >
            Refill custom amount
          </button>
        </Card>
        <Card title="Autopay and alerts">
          <div className="status-row">
            <Badge tone={billingProfile.subscription.autopayEnabled ? "success" : "neutral"}>
              Autopay {billingProfile.subscription.autopayEnabled ? "enabled" : "disabled"}
            </Badge>
            <Badge tone="brand">Next bill {shortDate(billingProfile.subscription.nextBillingDate)}</Badge>
          </div>
          <button className="button button-secondary" type="button" onClick={toggleAutopay}>
            Toggle monthly subscription autopay
          </button>
          <label className="field" style={{ marginTop: "1rem" }}>
            <span>Low-balance threshold</span>
            <select
              className="select"
              value={billingProfile.lowBalanceAlert.thresholdCents}
              onChange={(event) => changeLowBalanceThreshold(Number(event.target.value))}
            >
              {[100, 300, 500, 1000].map((amount) => (
                <option key={amount} value={amount}>
                  {formatMoney(amount)}
                </option>
              ))}
            </select>
          </label>
          <div className="actions">
            <button className="button button-secondary" type="button" onClick={simulateLowBalance}>
              Trigger $1 balance state
            </button>
            <button className="button button-primary" type="button" onClick={sendLowBalanceAlert}>
              Send low-balance alert
            </button>
          </div>
          <p className="tiny">
            Setting enabled: send message to payer when balance reaches the configured threshold.
          </p>
        </Card>
      </div>
      <div className="grid grid-2" style={{ marginTop: "1rem" }}>
        <Card title="Payment methods">
          {billingProfile.paymentMethods.map((method) => (
            <div className="status-row" key={method.id} style={{ marginBottom: "0.65rem" }}>
              <Badge tone={statusTone(method.status)}>{method.status.replaceAll("_", " ")}</Badge>
              <span>
                {method.label} - {method.brand} ending {method.last4}
              </span>
            </div>
          ))}
        </Card>
        <Card title="Payment history">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Receipt</th>
                </tr>
              </thead>
              <tbody>
                {billingProfile.refillHistory.map((refillItem) => (
                  <tr key={refillItem.id}>
                    <td>{shortDate(refillItem.createdAt)}</td>
                    <td>{formatMoney(refillItem.amountCents)}</td>
                    <td>
                      <Badge tone={statusTone(refillItem.status)}>{refillItem.status}</Badge>
                    </td>
                    <td>{refillItem.receiptUrl ? "Download placeholder" : "Unavailable"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </>
  );
}

export function MainContactPage() {
  const { account, contacts, designateMainContact } = useDemo();
  const mainContact = contacts.find((contact) => contact.id === account.mainContactId);

  return (
    <>
      <PageHeader eyebrow="Main contact" title="Designate the lifeline contact.">
        The main contact is the priority person for low-balance alerts, support follow-up, and
        urgent communication support.
      </PageHeader>
      <div className="grid grid-2">
        <Card title="Current main contact">
          <p className="lede">{mainContact?.displayName ?? "Not set"}</p>
          <p className="muted">{mainContact?.relationshipType}</p>
          <p className="tiny">
            Notification preferences: low balance, transcript notices, and billing receipts.
          </p>
        </Card>
        <Card title="Change main contact">
          <div className="grid">
            {contacts.map((contact) => (
              <button
                className="button button-secondary"
                type="button"
                key={contact.id}
                onClick={() => designateMainContact(contact.id)}
                disabled={contact.status !== "active"}
              >
                Set {contact.displayName} as main contact
              </button>
            ))}
          </div>
        </Card>
        <Card title="Mock lifeline event">
          <p className="muted">
            Your account balance reached the configured threshold. Sarah has been notified as the
            main contact.
          </p>
        </Card>
        <Card title="Support note">
          <p className="muted">
            Future provider integrations would determine when priority contact routing is available
            and what notification channels are approved.
          </p>
        </Card>
      </div>
    </>
  );
}

export function MessagesPage() {
  const { threads, contacts, changeDeliveryPreference } = useDemo();

  return (
    <>
      <PageHeader eyebrow="Messages" title="Threads, transcripts, and delivery preferences.">
        Voice messages can be represented as text transcripts, audio links, notifications, email
        copies, or portal-only records depending on settings.
      </PageHeader>
      <div className="grid">
        {threads.map((thread) => {
          const contact = contacts.find((item) => item.id === thread.contactId);
          return (
            <Card key={thread.id} title={thread.title}>
              <div className="status-row">
                <Badge tone={contact && canContactCommunicate(contact) ? "success" : "warning"}>
                  {contact && canContactCommunicate(contact) ? "Available" : "Unavailable"}
                </Badge>
                <span className="tiny">
                  {consecutiveOutsiderMessages(thread)} of {OUTSIDER_CONSECUTIVE_LIMIT} consecutive
                  outsider messages
                </span>
              </div>
              <p className="muted">{thread.messages.at(-1)?.body}</p>
              <label className="field">
                <span>Delivery preference</span>
                <select
                  className="select"
                  value={thread.deliveryPreference}
                  onChange={(event) =>
                    changeDeliveryPreference(thread.id, event.target.value as MessageDeliveryPreference)
                  }
                >
                  {Object.entries(deliveryLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <Link className="button button-secondary" href={`/portal/messages/${thread.id}`}>
                Open thread
              </Link>
            </Card>
          );
        })}
      </div>
    </>
  );
}

export function ThreadDetailPage({ threadId }: { threadId: string }) {
  const { threads, contacts, archiveThread, changeDeliveryPreference } = useDemo();
  const thread = threads.find((item) => item.id === threadId);
  if (!thread) {
    return <EmptyState title="Thread not found">Choose another thread from messages.</EmptyState>;
  }

  const contact = contacts.find((item) => item.id === thread.contactId);
  const archived = contact ? thread.archivedForContactIds.includes(contact.id) : false;

  return (
    <>
      <PageHeader eyebrow="Message thread" title={thread.title}>
        This view demonstrates transcript messages, audio placeholders, confidence warnings, and
        user-visible archive.
      </PageHeader>
      {archived ? (
        <Alert>
          This conversation has been removed from the selected user&apos;s view. Corrio may retain
          records as required by policy, law, provider rules, or account-support needs.
        </Alert>
      ) : null}
      <Card>
        <label className="field">
          <span>Delivery preference</span>
          <select
            className="select"
            value={thread.deliveryPreference}
            onChange={(event) =>
              changeDeliveryPreference(thread.id, event.target.value as MessageDeliveryPreference)
            }
          >
            {Object.entries(deliveryLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <div className="thread" style={{ marginTop: "1rem" }}>
          {thread.messages.map((message) => {
            const warning = transcriptConfidenceLabel(message);
            return (
              <div
                className={`bubble ${
                  message.sender === "outsider" ? "bubble-outsider" : "bubble-insider"
                }`}
                key={message.id}
              >
                <Badge tone={message.sender === "insider" ? "brand" : "neutral"}>{message.sender}</Badge>
                <p>{message.transcript ?? message.body}</p>
                {message.audioUrl ? <p className="tiny">Audio link placeholder available.</p> : null}
                {warning ? <Alert>{warning}</Alert> : null}
                <p className="tiny">{shortDate(message.createdAt)}</p>
              </div>
            );
          })}
        </div>
        {contact ? (
          <div className="actions">
            <button
              className="button button-danger"
              type="button"
              onClick={() => archiveThread(thread.id, contact.id)}
            >
              Delete / archive from view
            </button>
          </div>
        ) : null}
      </Card>
    </>
  );
}

export function SendMessagePage() {
  const { threads, contacts, sendMessage, simulateInsiderResponse, applySupportOverride } = useDemo();
  const [threadId, setThreadId] = useState(threads[1]?.id ?? threads[0]?.id ?? "");
  const [body, setBody] = useState("We are thinking of you today.");
  const [notice, setNotice] = useState<string | null>(null);
  const thread = threads.find((item) => item.id === threadId);
  const contact = contacts.find((item) => item.id === thread?.contactId);
  const count = thread ? consecutiveOutsiderMessages(thread) : 0;

  function handleSend() {
    const result = sendMessage(threadId, body);
    setNotice(result.allowed ? "Message sent in the demo thread." : result.reason ?? "Message blocked.");
  }

  return (
    <>
      <PageHeader eyebrow="Send message" title="Compose with message limits.">
        Outside contacts can send only three consecutive messages until the loved one responds or the
        weekly reset is reached. Main contact and support overrides are represented as placeholders.
      </PageHeader>
      <div className="grid grid-2">
        <Card title="Compose">
          <label className="field">
            <span>Thread</span>
            <select className="select" value={threadId} onChange={(event) => setThreadId(event.target.value)}>
              {threads.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Message</span>
            <textarea className="textarea" value={body} onChange={(event) => setBody(event.target.value)} />
          </label>
          <button className="button button-primary" type="button" onClick={handleSend}>
            Send mock message
          </button>
          {notice ? <Alert tone={notice.includes("sent") ? "success" : "warning"}>{notice}</Alert> : null}
        </Card>
        <Card title="Throttle state">
          <div className="status-row">
            <Badge tone={count >= OUTSIDER_CONSECUTIVE_LIMIT ? "warning" : "success"}>
              {count} of {OUTSIDER_CONSECUTIVE_LIMIT}
            </Badge>
            <span>{contact?.displayName ?? "Selected contact"}</span>
          </div>
          <p className="muted">
            Weekly reset: {thread ? shortDate(thread.weeklyResetAt) : "No thread selected"}. Support
            override is available as a demo placeholder.
          </p>
          <div className="actions">
            <button className="button button-secondary" type="button" onClick={() => simulateInsiderResponse(threadId)}>
              Simulate insider response
            </button>
            <button className="button button-secondary" type="button" onClick={() => applySupportOverride(threadId)}>
              Apply support override
            </button>
          </div>
        </Card>
      </div>
    </>
  );
}

export function ContactsPage() {
  const { contacts, blockContact } = useDemo();

  return (
    <>
      <PageHeader eyebrow="Contacts" title="Manage availability and privacy controls.">
        Contact status is shown without disclosing private block reasons. Blocking pauses messages
        and notifications.
      </PageHeader>
      <Alert>
        Privacy note: Corrio should not tell someone directly that they were blocked by an
        incarcerated person. Use neutral availability language.
      </Alert>
      <div className="grid" style={{ marginTop: "1rem" }}>
        {contacts.map((contact) => (
          <Card key={contact.id} title={contact.displayName}>
            <div className="status-row">
              <Badge tone={statusTone(contact.status)}>{contact.status.replaceAll("_", " ")}</Badge>
              <Badge tone={statusTone(contact.policyStatus)}>{contactPolicyLabel(contact.policyStatus)}</Badge>
              {contact.isMainContact ? <Badge tone="brand">Main contact</Badge> : null}
            </div>
            <p className="muted">
              {contact.relationshipType} - {contact.status === "blocked" ? neutralUnavailableMessage() : contact.phone}
            </p>
            <div className="actions">
              <button
                className="button button-secondary"
                type="button"
                onClick={() => blockContact(contact.id, contact.status !== "blocked")}
              >
                {contact.status === "blocked" ? "Unblock contact" : "Block contact"}
              </button>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

export function StorySubmissionPage() {
  const { account, stories, submitStory } = useDemo();
  const latest = stories[0];
  const [title, setTitle] = useState("A steady line home");
  const [body, setBody] = useState(
    "Short updates helped our family coordinate support and keep ordinary routines alive."
  );
  const [displayNameOption, setDisplayNameOption] =
    useState<StorySubmission["displayNameOption"]>("first_name");
  const [relationshipType, setRelationshipType] = useState("Sister");
  const [consentGiven, setConsentGiven] = useState(false);
  const [mayFollowUp, setMayFollowUp] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    const story: StorySubmission = {
      id: `story_${Date.now()}`,
      accountId: account.id,
      slug: "demo-submitted-story",
      title,
      body,
      displayNameOption,
      publicDisplayName: displayNameOption === "anonymous" ? "Anonymous family member" : "Sarah",
      relationshipType,
      consentGiven,
      mayFollowUp,
      status: "draft",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    submitStory(story);
    setSubmitted(true);
  }

  return (
    <>
      <PageHeader eyebrow="Story submission" title="Share a story with review and consent.">
        Stories are drafts until submitted, then moderation decides whether changes are needed or
        whether the story can be approved. Stories must not publish automatically.
      </PageHeader>
      <div className="grid grid-2">
        <Card title="Submission form">
          <label className="field">
            <span>Story title</span>
            <input className="input" value={title} onChange={(event) => setTitle(event.target.value)} />
          </label>
          <label className="field">
            <span>Story body</span>
            <textarea className="textarea" value={body} onChange={(event) => setBody(event.target.value)} />
          </label>
          <label className="field">
            <span>Display name</span>
            <select
              className="select"
              value={displayNameOption}
              onChange={(event) =>
                setDisplayNameOption(event.target.value as StorySubmission["displayNameOption"])
              }
            >
              <option value="first_name">First name</option>
              <option value="anonymous">Anonymous</option>
              <option value="internal_only">Internal only</option>
            </select>
          </label>
          <label className="field">
            <span>Relationship type</span>
            <input
              className="input"
              value={relationshipType}
              onChange={(event) => setRelationshipType(event.target.value)}
            />
          </label>
          <label className="field">
            <span>Optional photo upload</span>
            <input className="input" type="file" aria-label="Optional photo upload placeholder" />
          </label>
          <label className="status-row">
            <input
              type="checkbox"
              checked={consentGiven}
              onChange={(event) => setConsentGiven(event.target.checked)}
            />
            <span>I consent to Corrio reviewing this story for possible publication.</span>
          </label>
          <label className="status-row">
            <input
              type="checkbox"
              checked={mayFollowUp}
              onChange={(event) => setMayFollowUp(event.target.checked)}
            />
            <span>Corrio may follow up with me about this story.</span>
          </label>
          <button className="button button-primary" type="button" disabled={!consentGiven} onClick={handleSubmit}>
            Submit for review
          </button>
          {submitted ? <Alert tone="success">Story submitted for moderation.</Alert> : null}
        </Card>
        <Card title="Submission status">
          <div className="status-row">
            <Badge tone={statusTone(latest?.status ?? "draft")}>
              {(latest?.status ?? "draft").replaceAll("_", " ")}
            </Badge>
            <span>{latest?.title ?? "No story yet"}</span>
          </div>
          <p className="muted">
            Status examples: Draft, Submitted, Under Review, Approved, Needs Changes. Publication is
            manual after consent and moderation.
          </p>
        </Card>
      </div>
    </>
  );
}

export function SettingsPage() {
  const { account, threads } = useDemo();

  return (
    <>
      <PageHeader eyebrow="Settings" title="Account, privacy, and demo controls.">
        This page gathers account-management concepts that would become real settings in production.
      </PageHeader>
      <div className="grid grid-2">
        <Card title="Account profile">
          <p className="muted">Corrio number: {account.corrioNumber.phoneNumber}</p>
          <p className="muted">Insider nickname: {account.insider.nickname}</p>
          <p className="muted">Facility/provider placeholder: {account.insider.providerName}</p>
        </Card>
        <Card title="Privacy and social sharing">
          <p className="muted">
            Social sharing is optional and privacy-safe. Share copy should never include an insider
            name, facility, DOC number, Corrio number, balance, or account detail.
          </p>
        </Card>
        <Card title="Delete / archive messages">
          <p className="muted">
            Threads archived from view: {threads.filter((thread) => thread.archivedForContactIds.length > 0).length}.
          </p>
          <p className="tiny">
            This removes the conversation from your view. Corrio may retain records as required by
            policy, law, provider rules, or account-support needs.
          </p>
        </Card>
        <Card title="Integration placeholders">
          <p className="muted">
            Future settings would connect to authentication, notification channels, payment provider
            customer profiles, data export, and account closure workflows.
          </p>
        </Card>
      </div>
    </>
  );
}
