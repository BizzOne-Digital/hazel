"use client";

import { useMemo, useState } from "react";
import { organization, paypal } from "@/data/config";
import {
  buildPayPalDonateUrl,
  formatAmount,
  isPayPalConfigured,
  parseAmount,
} from "@/lib/paypal";

type Frequency = "one-time" | "monthly";

/**
 * PayPal giving panel.
 *
 * DEVELOPER NOTE: Requires one PayPal value in `src/data/config.ts`
 * (`paypal.hostedButtonId`, `paypal.businessEmail` or `paypal.paypalMeHandle`).
 * When nothing is configured, the panel intentionally shows phone and email
 * giving instructions instead of a button that cannot complete a payment.
 */
export function PayPalDonatePanel() {
  const configured = isPayPalConfigured();
  const [selected, setSelected] = useState<number | null>(50);
  const [customAmount, setCustomAmount] = useState("");
  const [frequency, setFrequency] = useState<Frequency>("one-time");
  const [error, setError] = useState<string | null>(null);

  const activeAmount = useMemo(() => {
    if (selected !== null) return selected;
    return parseAmount(customAmount);
  }, [selected, customAmount]);

  const donateUrl = buildPayPalDonateUrl(activeAmount);

  const handleCustomChange = (value: string) => {
    setCustomAmount(value);
    setSelected(null);
    setError(null);
  };

  const handleSubmit = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!activeAmount) {
      event.preventDefault();
      setError("Please choose an amount or enter your own amount.");
      return;
    }
    setError(null);
  };

  if (!configured) {
    return (
      <div className="editorial-frame" style={{ padding: "clamp(1.5rem, 4vw, 2.25rem)" }}>
        <h3 className="display" style={{ fontSize: "1.5rem", margin: "0 0 0.75rem" }}>
          Online giving is being set up
        </h3>
        <p style={{ color: "var(--warm-brown)", marginTop: 0 }}>
          PayPal giving for Operation Air Ministry is not connected yet. Until it
          is live, you can arrange a donation directly with the ministry by phone
          or email.
        </p>
        <div className="cta-row" style={{ marginTop: "1.5rem" }}>
          <a href={organization.phoneUrl} className="btn btn-primary">
            Call {organization.phone}
          </a>
          <a href={organization.emailUrl} className="btn btn-secondary">
            Email the Ministry
          </a>
        </div>
        {/*
          DEVELOPER NOTE:
          Add the ministry's PayPal hosted button ID (or account email /
          PayPal.Me handle) to `paypal` in src/data/config.ts. The donate
          buttons below activate automatically once a value is present.
        */}
      </div>
    );
  }

  return (
    <div className="editorial-frame donate-panel">
      <fieldset className="donate-fieldset">
        <legend className="donate-legend">Choose a giving type</legend>
        <div className="donate-toggle" role="group">
          {(["one-time", "monthly"] as const).map((option) => (
            <button
              key={option}
              type="button"
              className="donate-toggle__btn"
              aria-pressed={frequency === option}
              onClick={() => setFrequency(option)}
            >
              {option === "one-time" ? "One-time gift" : "Monthly gift"}
            </button>
          ))}
        </div>
        {frequency === "monthly" && (
          <p className="donate-hint">
            On the PayPal page, choose the option to make this a recurring
            monthly donation.
          </p>
        )}
      </fieldset>

      <fieldset className="donate-fieldset">
        <legend className="donate-legend">Choose an amount</legend>
        <div className="donate-amounts">
          {paypal.suggestedAmounts.map((amount) => (
            <button
              key={amount}
              type="button"
              className="donate-amount"
              aria-pressed={selected === amount}
              onClick={() => {
                setSelected(amount);
                setCustomAmount("");
                setError(null);
              }}
            >
              {formatAmount(amount)}
            </button>
          ))}
        </div>

        <div className="form-field" style={{ marginTop: "1.25rem", marginBottom: 0 }}>
          <label htmlFor="donate-custom">Or enter your own amount (US dollars)</label>
          <input
            id="donate-custom"
            name="donate-custom"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder="For example, 75"
            value={customAmount}
            onChange={(e) => handleCustomChange(e.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "donate-error" : undefined}
          />
          {error && (
            <p id="donate-error" className="form-error" role="alert">
              {error}
            </p>
          )}
        </div>
      </fieldset>

      <a
        href={donateUrl ?? "#"}
        className="btn btn-primary donate-submit"
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleSubmit}
      >
        {activeAmount
          ? `Give ${formatAmount(activeAmount)} with PayPal`
          : "Continue with PayPal"}
      </a>

      <p className="donate-secure">
        You will finish your donation on PayPal’s secure website. A PayPal
        account is not required — debit and credit cards are accepted.
      </p>
    </div>
  );
}
