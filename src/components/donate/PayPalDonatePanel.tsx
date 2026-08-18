"use client";

import { organization } from "@/data/config";
import { DonationTaxNotice } from "@/components/donate/DonationTaxNotice";
import { buildPayPalDonateUrl, isPayPalConfigured } from "@/lib/paypal";

/**
 * Simple PayPal Donate button for the donations page.
 * Opens the ministry’s PayPal donate link in a new tab.
 */
export function PayPalDonatePanel() {
  const configured = isPayPalConfigured();
  const donateUrl = buildPayPalDonateUrl();

  if (!configured || !donateUrl) {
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
        <DonationTaxNotice style={{ marginTop: "1.25rem" }} />
        <div className="cta-row" style={{ marginTop: "1.5rem" }}>
          <a href={organization.phoneUrl} className="btn btn-primary">
            Call {organization.phone}
          </a>
          <a href={organization.emailUrl} className="btn btn-secondary">
            Email the Ministry
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className="editorial-frame donate-panel"
      style={{ padding: "clamp(1.5rem, 4vw, 2.25rem)" }}
    >
      <h3 className="display" style={{ fontSize: "1.65rem", margin: "0 0 0.75rem" }}>
        Donate with PayPal
      </h3>
      <p style={{ color: "var(--warm-brown)", marginTop: 0, marginBottom: "1.5rem" }}>
        Your gift helps provide air conditioners to seniors on fixed incomes who
        cannot afford one. You will complete your donation on PayPal’s secure
        website.
      </p>

      <DonationTaxNotice style={{ marginBottom: "1.5rem" }} />

      <a
        href={donateUrl}
        className="btn btn-primary donate-submit"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Donate with PayPal — opens in a new tab"
      >
        Donate
      </a>

      <p className="donate-secure" style={{ marginTop: "1.25rem" }}>
        A PayPal account is not required — debit and credit cards are accepted.
        Operation Air Ministry does not collect your payment details on this
        website.
      </p>

      <div className="cta-row" style={{ marginTop: "1.5rem" }}>
        <a href={organization.phoneUrl} className="btn btn-secondary">
          Call {organization.phone}
        </a>
        <a href={organization.emailUrl} className="btn btn-secondary">
          Email the Ministry
        </a>
      </div>
    </div>
  );
}
