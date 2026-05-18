import type { BillingProfile, LowBalanceAlert, RefillTransaction } from "@/lib/types";

export function formatMoney(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(cents / 100);
}

export function shouldTriggerLowBalanceAlert(balanceCents: number, alert: LowBalanceAlert): boolean {
  return alert.notifyPayerAtThreshold && balanceCents <= alert.thresholdCents;
}

export function setAutopay(profile: BillingProfile, enabled: boolean): BillingProfile {
  return {
    ...profile,
    subscription: {
      ...profile.subscription,
      autopayEnabled: enabled
    }
  };
}

export function setLowBalanceThreshold(profile: BillingProfile, thresholdCents: number): BillingProfile {
  return {
    ...profile,
    lowBalanceAlert: {
      ...profile.lowBalanceAlert,
      thresholdCents
    }
  };
}

export function refillBalance(profile: BillingProfile, amountCents: number): BillingProfile {
  const transaction: RefillTransaction = {
    id: `refill_${Date.now()}`,
    amountCents,
    status: "succeeded",
    createdAt: new Date().toISOString(),
    paymentMethodId: profile.paymentMethods[0]?.id ?? "pm_demo"
  };

  return {
    ...profile,
    balanceCents: profile.balanceCents + amountCents,
    refillHistory: [transaction, ...profile.refillHistory]
  };
}

export function simulateBalanceAtOneDollar(profile: BillingProfile): BillingProfile {
  return {
    ...profile,
    balanceCents: 100
  };
}

// Future integration point: replace mock profile updates with payment-provider
// customer objects, saved payment methods, invoices, webhooks, and receipts.
