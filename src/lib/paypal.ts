import { paypal } from "@/data/config";

/** True when at least one PayPal destination has been supplied */
export function isPayPalConfigured(): boolean {
  return Boolean(
    paypal.donateUrl ||
      paypal.hostedButtonId ||
      paypal.businessEmail ||
      paypal.paypalMeHandle
  );
}

/**
 * Builds a PayPal donation URL.
 * Prefers the client-supplied full donate link when available.
 */
export function buildPayPalDonateUrl(amount?: number | null): string | null {
  if (paypal.donateUrl) {
    return paypal.donateUrl;
  }

  const validAmount =
    typeof amount === "number" && Number.isFinite(amount) && amount > 0
      ? amount.toFixed(2)
      : null;

  if (paypal.hostedButtonId) {
    const params = new URLSearchParams({
      hosted_button_id: paypal.hostedButtonId,
    });
    if (validAmount) params.set("amount", validAmount);
    return `https://www.paypal.com/donate/?${params.toString()}`;
  }

  if (paypal.businessEmail) {
    const params = new URLSearchParams({
      business: paypal.businessEmail,
      currency_code: paypal.currency,
      item_name: paypal.itemName,
      no_recurring: "0",
    });
    if (validAmount) params.set("amount", validAmount);
    return `https://www.paypal.com/donate/?${params.toString()}`;
  }

  if (paypal.paypalMeHandle) {
    const base = `https://www.paypal.com/paypalme/${paypal.paypalMeHandle}`;
    return validAmount ? `${base}/${validAmount}` : base;
  }

  return null;
}

/** Parses a free-text amount into a positive number, or null */
export function parseAmount(input: string): number | null {
  const cleaned = input.replace(/[^0-9.]/g, "");
  if (!cleaned) return null;
  const value = Number.parseFloat(cleaned);
  if (!Number.isFinite(value) || value <= 0) return null;
  return Math.round(value * 100) / 100;
}

export function formatAmount(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: paypal.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
}
