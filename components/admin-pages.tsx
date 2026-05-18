"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useDemo } from "@/components/demo-provider";
import { Alert, Badge, Card, Metric, PageHeader } from "@/components/ui";
import { supportTickets } from "@/lib/mock-data";
import { formatMoney } from "@/lib/services/billing-service";
import { contactPolicyLabel } from "@/lib/services/contact-policy-service";
import { OUTSIDER_CONSECUTIVE_LIMIT, consecutiveOutsiderMessages } from "@/lib/services/messaging-service";
import type { StorySubmissionStatus } from "@/lib/types";

function statusTone(status: string) {
  if (["active", "succeeded", "approved", "open"].includes(status)) return "success" as const;
  if (["blocked", "failed", "past_due", "rejected"].includes(status)) return "danger" as const;
  if (["pending_review", "pending_approval", "under_review", "needs_changes", "waiting_on_customer"].includes(status)) {
    return "warning" as const;
  }
  return "neutral" as const;
}

function shortDate(value: string) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", hour: "numeric" }).format(
    new Date(value)
  );
}

export function AdminHomePage() {
  const { account, billingProfile, contacts, stories, auditEvents } = useDemo();
  return (
    <>
      <PageHeader eyebrow="Support/admin demo" title="Operational views for support review.">
        Admin pages intentionally show metadata and operational status first, not full sensitive
        message content by default.
      </PageHeader>
      <div className="grid grid-4">
        <Metric label="Account" value={account.id} hint={account.insider.nickname} />
        <Metric label="Balance" value={formatMoney(billingProfile.balanceCents)} />
        <Metric label="Blocked contacts" value={`${contacts.filter((c) => c.status === "blocked").length}`} />
        <Metric label="Audit events" value={`${auditEvents.length}`} />
      </div>
      <div className="grid grid-3" style={{ marginTop: "1rem" }}>
        <Card title="Account lookup">
          <p className="muted">Search mock accounts and inspect payer, main contact, and support status.</p>
          <Link className="button button-secondary" href="/admin/accounts">
            Open accounts
          </Link>
        </Card>
        <Card title="Story moderation">
          <p className="muted">{stories.filter((story) => story.status === "under_review").length} story awaiting review.</p>
          <Link className="button button-secondary" href="/admin/story-moderation">
            Review stories
          </Link>
        </Card>
        <Card title="Billing support">
          <p className="muted">Review failed payment state and trigger mock low-balance notifications.</p>
          <Link className="button button-secondary" href="/admin/billing">
            Open billing support
          </Link>
        </Card>
      </div>
    </>
  );
}

export function AdminAccountsPage() {
  const { account, billingProfile, contacts } = useDemo();
  const [query, setQuery] = useState("");
  const mainContact = contacts.find((contact) => contact.id === account.mainContactId);
  const matches = [account].filter((item) =>
    `${item.id} ${item.insider.nickname} ${mainContact?.displayName ?? ""}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <>
      <PageHeader eyebrow="Account lookup" title="Search and inspect mock account summaries.">
        Support sees account metadata and recent message metadata by default.
      </PageHeader>
      <label className="field">
        <span>Search account, insider nickname, or main contact</span>
        <input className="input" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <div className="table-wrap" style={{ marginTop: "1rem" }}>
        <table>
          <thead>
            <tr>
              <th>Account</th>
              <th>Insider</th>
              <th>Main contact</th>
              <th>Balance</th>
              <th>Status</th>
              <th>Open</th>
            </tr>
          </thead>
          <tbody>
            {matches.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.insider.nickname}</td>
                <td>{mainContact?.displayName}</td>
                <td>{formatMoney(billingProfile.balanceCents)}</td>
                <td>
                  <Badge tone="success">{billingProfile.subscription.status}</Badge>
                </td>
                <td>
                  <Link href={`/admin/accounts/${item.id}`}>View</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export function AdminAccountDetailPage({ accountId }: { accountId: string }) {
  const { account, billingProfile, contacts, threads } = useDemo();
  const mainContact = contacts.find((contact) => contact.id === account.mainContactId);

  return (
    <>
      <PageHeader eyebrow="Account detail" title={`Account ${accountId}`}>
        Support summary for payer, main contact, balance, subscription, and recent message metadata.
      </PageHeader>
      <div className="grid grid-4">
        <Metric label="Payer / main contact" value={mainContact?.displayName ?? "Not set"} />
        <Metric label="Balance" value={formatMoney(billingProfile.balanceCents)} />
        <Metric label="Subscription" value={billingProfile.subscription.status} />
        <Metric label="Facility" value={account.insider.facilityName} />
      </div>
      <Card title="Recent message metadata" className="card-elevated">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Thread</th>
                <th>Message count</th>
                <th>Last sender</th>
                <th>Last activity</th>
              </tr>
            </thead>
            <tbody>
              {threads.map((thread) => {
                const last = thread.messages.at(-1);
                return (
                  <tr key={thread.id}>
                    <td>{thread.title}</td>
                    <td>{thread.messages.length}</td>
                    <td>{last?.sender ?? "None"}</td>
                    <td>{last ? shortDate(last.createdAt) : "None"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

export function ContactSafetyPage() {
  const { contacts, threads, applySupportOverride } = useDemo();
  return (
    <>
      <PageHeader eyebrow="Contact safety" title="Blocks, throttles, and support overrides.">
        View reciprocal block state, approved-list status, message throttling, and mock support
        override controls.
      </PageHeader>
      <div className="grid">
        {contacts.map((contact) => {
          const thread = threads.find((item) => item.contactId === contact.id);
          const count = thread ? consecutiveOutsiderMessages(thread) : 0;
          return (
            <Card key={contact.id} title={contact.displayName}>
              <div className="status-row">
                <Badge tone={statusTone(contact.status)}>{contact.status.replaceAll("_", " ")}</Badge>
                <Badge tone={statusTone(contact.policyStatus)}>{contactPolicyLabel(contact.policyStatus)}</Badge>
                {contact.blockRelationship.outsiderBlockedInsider ? <Badge tone="warning">Outsider paused</Badge> : null}
                {contact.blockRelationship.insiderBlockedOutsider ? <Badge tone="warning">Insider hidden</Badge> : null}
                {thread?.supportOverrideActive ? <Badge tone="brand">Override active</Badge> : null}
              </div>
              <p className="muted">
                Message throttle: {count} of {OUTSIDER_CONSECUTIVE_LIMIT} consecutive outsider messages.
              </p>
              {thread ? (
                <button className="button button-secondary" type="button" onClick={() => applySupportOverride(thread.id)}>
                  Add support override placeholder
                </button>
              ) : null}
            </Card>
          );
        })}
      </div>
    </>
  );
}

export function StoryModerationPage() {
  const { stories, moderateStory } = useDemo();

  function update(id: string, status: StorySubmissionStatus) {
    moderateStory(id, status, status === "approved" ? "Consent confirmed and sensitive details reviewed." : "Reviewer requested changes.");
  }

  return (
    <>
      <PageHeader eyebrow="Story moderation" title="Review consent and publication status.">
        Stories require explicit consent and manual moderation before public display.
      </PageHeader>
      <div className="grid">
        {stories.map((story) => (
          <Card key={story.id} title={story.title}>
            <div className="status-row">
              <Badge tone={statusTone(story.status)}>{story.status.replaceAll("_", " ")}</Badge>
              <Badge tone={story.consentGiven ? "success" : "danger"}>
                Consent {story.consentGiven ? "confirmed" : "missing"}
              </Badge>
              <Badge tone="neutral">{story.displayNameOption.replaceAll("_", " ")}</Badge>
            </div>
            <p className="muted">{story.body}</p>
            <Alert>
              Privacy warning: remove sensitive facility, account, or message details before public
              publication.
            </Alert>
            <div className="actions">
              <button className="button button-primary" type="button" onClick={() => update(story.id, "approved")}>
                Approve
              </button>
              <button className="button button-secondary" type="button" onClick={() => update(story.id, "needs_changes")}>
                Needs changes
              </button>
              <button className="button button-danger" type="button" onClick={() => update(story.id, "rejected")}>
                Reject
              </button>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

export function AdminBillingPage() {
  const { billingProfile, sendLowBalanceAlert } = useDemo();
  return (
    <>
      <PageHeader eyebrow="Billing support" title="Review refills and payment recovery.">
        Support can inspect refill history, subscription status, failed payments, and trigger a mock
        low-balance notification.
      </PageHeader>
      {billingProfile.failedPaymentRecoveryActive ? (
        <Alert tone="danger">Failed payment recovery is active for the backup card.</Alert>
      ) : null}
      <div className="grid grid-2">
        <Card title="Subscription">
          <p className="muted">Status: {billingProfile.subscription.status}</p>
          <p className="muted">Autopay: {billingProfile.subscription.autopayEnabled ? "Enabled" : "Disabled"}</p>
          <p className="muted">Monthly amount: {formatMoney(billingProfile.subscription.amountCents)}</p>
          <button className="button button-primary" type="button" onClick={sendLowBalanceAlert}>
            Trigger mock low-balance notification
          </button>
        </Card>
        <Card title="Refill history">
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
                {billingProfile.refillHistory.map((refill) => (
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
      </div>
    </>
  );
}

export function AuditLogPage() {
  const { auditEvents } = useDemo();
  const sorted = useMemo(
    () => [...auditEvents].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [auditEvents]
  );
  return (
    <>
      <PageHeader eyebrow="Audit log" title="Mock operational event trail.">
        Audit events demonstrate account, billing, safety, message archive, story, and support
        override tracking.
      </PageHeader>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Actor</th>
              <th>Action</th>
              <th>Detail</th>
              <th>Sensitivity</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((event) => (
              <tr key={event.id}>
                <td>{shortDate(event.createdAt)}</td>
                <td>{event.actor}</td>
                <td>{event.action}</td>
                <td>{event.detail}</td>
                <td>
                  <Badge tone={event.sensitivity === "restricted" ? "warning" : "neutral"}>
                    {event.sensitivity}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="tiny">Support ticket status: {supportTickets[0].status.replaceAll("_", " ")}.</p>
    </>
  );
}
