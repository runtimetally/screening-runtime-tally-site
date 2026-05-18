# Corrio Website and Account Portal Prototype

Corrio is a correctional communications platform concept that helps outside contacts support a loved one through voice/text-style messaging, refillable balances, main contact routing, account-based support, and safety controls.

This repo contains a polished Next.js prototype for executive review. It uses mock data only and does not connect to telephony, DOC/PAN systems, payment processors, SMS, email, Auth0, Stripe, or production provider APIs.

## Tech Stack

- Next.js App Router
- TypeScript
- React
- CSS design system in `app/globals.css`
- Vitest for business-rule tests
- Mock service layer in `lib/services`

## Run Locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

In this workspace, a standalone pnpm executable was used because npm was not available on PATH.

## Useful Scripts

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Demo Routes

Public:

- `/`
- `/how-it-works`
- `/pricing`
- `/availability`
- `/print-resources`
- `/stories`
- `/faq`
- `/support`
- `/signin`
- `/signup`

Portal:

- `/portal`
- `/portal/billing`
- `/portal/main-contact`
- `/portal/messages`
- `/portal/send-message`
- `/portal/contacts`
- `/portal/story-submission`
- `/portal/settings`

Insider simulation:

- `/insider-demo`
- `/insider-demo/messages`
- `/insider-demo/contacts`
- `/insider-demo/account-summary`

Admin/support:

- `/admin`
- `/admin/accounts`
- `/admin/contact-safety`
- `/admin/story-moderation`
- `/admin/billing`
- `/admin/audit-log`

## Demo Credentials and Role Switching

No real credentials are required. Use the demo role switcher in the portal, insider simulation, or admin sidebar to switch between:

- Public visitor
- Registered outsider
- Payer / main contact
- Additional contact
- Insider view simulation
- Support/admin

The role switcher is demo-only. Production auth should use verified sessions, secure cookies, MFA where appropriate, and role-based access controls.

## Feature List

- Public marketing website with product explanation, pricing concepts, availability checker, print resources, stories, FAQ, support, signup, and sign-in.
- Account portal with dashboard, balance, refill, autopay, failed payment state, low-balance alert threshold, main contact, messages, transcript preferences, send-message throttling, contacts, blocking, story submission, and settings.
- Insider experience simulation with phone menu preview, explicit `#` end-message command, contact controls, and PAN/address book alignment concepts.
- Support/admin demo with account lookup, contact safety, story moderation, billing support, and audit log.
- SEO metadata, sitemap, robots rules, and FAQ structured data placeholder.
- Safety and privacy copy for social sharing, story consent, neutral block language, and user-visible message archive.

## Mock Integration Notes

Service placeholders live in `lib/services`:

- `auth-service.ts`
- `billing-service.ts`
- `messaging-service.ts`
- `notification-service.ts`
- `transcription-service.ts`
- `contact-policy-service.ts`
- `story-moderation-service.ts`
- `audit-log-service.ts`

The UI calls these services instead of placing the main business rules directly in components.

## Future Production Integration Plan

1. Replace demo role switching with production authentication and authorization.
2. Connect billing profiles, saved payment methods, invoices, receipts, and webhooks to a payment provider.
3. Connect Corrio number assignment, voice events, IVR menus, audio storage, and message delivery to approved telephony/provider systems.
4. Integrate contact policy validation with facility/provider rules and approved-number/PAN data where permitted.
5. Add notification delivery through approved SMS, email, and push channels.
6. Add transcription processing, confidence scoring, redaction, and review workflows.
7. Persist stories through moderation queues with consent records and publication controls.
8. Move audit events to append-only storage with retention policies reviewed by legal and compliance teams.

## Known Limitations

- Mock data only.
- No production auth, billing, telephony, SMS, email, or DOC/PAN integration.
- Print resources use browser printing and PDF placeholders.
- Story moderation is local demo state only.
- Message archive removes conversations from a demo user's view but does not persist across refresh.

## Safety and Privacy Assumptions

- Public pages do not expose sensitive account data.
- Social sharing is opt-in and privacy-safe.
- Story submissions require consent and never publish automatically.
- Blocking uses neutral language and avoids disclosing who initiated a block.
- Deleting messages means removing from user view, not promising permanent destruction of records required by policy, law, provider rules, or account-support needs.
