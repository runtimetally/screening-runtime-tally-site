"use client";

import { useDemo } from "@/components/demo-provider";
import { Alert, Badge, Card, Metric, PageHeader, Stepper } from "@/components/ui";
import { formatMoney } from "@/lib/services/billing-service";
import { contactPolicyLabel, neutralUnavailableMessage } from "@/lib/services/contact-policy-service";

function tone(status: string) {
  if (["active", "allowed"].includes(status)) return "success" as const;
  if (["blocked", "not_on_approved_list"].includes(status)) return "danger" as const;
  if (["pending_review", "pending_approval"].includes(status)) return "warning" as const;
  return "neutral" as const;
}

export function InsiderHomePage() {
  const { account, billingProfile, threads, contacts } = useDemo();
  const mainContact = contacts.find((contact) => contact.id === account.mainContactId);
  const newMessages = threads.reduce((total, thread) => total + thread.messages.filter((m) => m.sender === "outsider").length, 0);

  return (
    <>
      <PageHeader eyebrow="Insider experience simulation" title="Phone and IVR behavior preview.">
        This is not a real incarcerated-user web login. It demonstrates phone menu concepts,
        explicit end-message commands, contact controls, and account summary language.
      </PageHeader>
      <Alert>
        Facility/provider contact rules vary. This prototype demonstrates configurable contact
        validation only.
      </Alert>
      <div className="grid grid-2" style={{ marginTop: "1rem" }}>
        <Card title="Phone menu preview">
          <div className="phone-panel">
            <p>You have {newMessages} new messages.</p>
            <p>Your account balance is {formatMoney(billingProfile.balanceCents)}.</p>
            <p>Your main contact is {mainContact?.displayName ?? "not set"}.</p>
            <ol>
              <li>Press 1 for messages</li>
              <li>Press 2 to leave a message</li>
              <li>Press 3 for contacts</li>
              <li>Press 4 for account summary</li>
            </ol>
          </div>
        </Card>
        <Card title="End message command">
          <Stepper
            steps={[
              { title: "Record message", body: "Caller records a voice message after the prompt." },
              { title: "Press # to finish", body: "Explicit end command is preferred over waiting for silence." },
              { title: "Review options", body: "Press 1 to listen, 2 to re-record, or 3 to cancel." }
            ]}
          />
          <p className="tiny">
            Silence detection remains a fallback for usability and accessibility.
          </p>
        </Card>
      </div>
    </>
  );
}

export function InsiderMessagesPage() {
  const { threads } = useDemo();

  return (
    <>
      <PageHeader eyebrow="Messages" title="Phone menu message list.">
        A phone-based experience can summarize new messages, play audio, and confirm when a reply is
        saved.
      </PageHeader>
      <div className="grid">
        {threads.map((thread) => (
          <Card key={thread.id} title={thread.title}>
            <Badge tone="brand">{thread.messages.length} total messages</Badge>
            <p className="muted">
              Latest: {thread.messages.at(-1)?.body ?? "No messages in this thread."}
            </p>
            <p className="tiny">
              Demo IVR options: press 1 to play latest, 2 to reply, 3 for previous messages.
            </p>
          </Card>
        ))}
      </div>
    </>
  );
}

export function InsiderContactsPage() {
  const { contacts, insiderBlockContact } = useDemo();

  return (
    <>
      <PageHeader eyebrow="Contacts" title="Insider contact controls and PAN alignment.">
        The demo shows available contacts, blocked contacts, reciprocal block state, and mock
        DOC/PAN status.
      </PageHeader>
      <div className="grid">
        {contacts.map((contact) => (
          <Card key={contact.id} title={contact.displayName}>
            <div className="status-row">
              <Badge tone={tone(contact.status)}>{contact.status.replaceAll("_", " ")}</Badge>
              <Badge tone={tone(contact.policyStatus)}>{contactPolicyLabel(contact.policyStatus)}</Badge>
              {contact.blockRelationship.outsiderBlockedInsider ? (
                <Badge tone="warning">Unavailable from outside</Badge>
              ) : null}
              {contact.blockRelationship.insiderBlockedOutsider ? (
                <Badge tone="danger">Hidden in phone menu</Badge>
              ) : null}
            </div>
            <p className="muted">
              {contact.status === "blocked" ? neutralUnavailableMessage() : contact.relationshipType}
            </p>
            <button
              className="button button-secondary"
              type="button"
              onClick={() => insiderBlockContact(contact.id, !contact.blockRelationship.insiderBlockedOutsider)}
            >
              {contact.blockRelationship.insiderBlockedOutsider ? "Show contact" : "Block / hide contact"}
            </button>
          </Card>
        ))}
      </div>
    </>
  );
}

export function InsiderAccountSummaryPage() {
  const { account, billingProfile, contacts } = useDemo();
  const mainContact = contacts.find((contact) => contact.id === account.mainContactId);

  return (
    <>
      <PageHeader eyebrow="Account summary" title="Phone-friendly account status.">
        A concise IVR summary can state balance, main contact, Corrio number, and support status.
      </PageHeader>
      <div className="grid grid-4">
        <Metric label="Balance" value={formatMoney(billingProfile.balanceCents)} />
        <Metric label="Main contact" value={mainContact?.displayName ?? "Not set"} />
        <Metric label="Corrio number" value={account.corrioNumber.phoneNumber} />
        <Metric label="Provider" value={account.insider.providerName} />
      </div>
      <Card title="PAN / address book disclaimer" className="card-elevated">
        <p className="muted">
          Facility/provider contact rules vary. This prototype demonstrates configurable contact
          validation only. A production contactPolicyService or panValidationService would connect to
          approved contact data where permitted.
        </p>
      </Card>
    </>
  );
}
