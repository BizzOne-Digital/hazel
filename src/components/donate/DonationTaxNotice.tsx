import { paypal } from "@/data/config";

/**
 * Shown on the donate page until 501(c)(3) status and tax deductibility
 * are verified. Keeps donors from claiming a deduction by mistake.
 */
export function DonationTaxNotice({
  style,
}: {
  style?: React.CSSProperties;
}) {
  if (paypal.taxDeductibleVerified) {
    return null;
  }

  return (
    <p className="cost-notice" role="note" style={style}>
      <strong>Not tax deductible:</strong> Donations to Operation Air Ministry
      are not yet tax deductible. Please do not claim your gift as a charitable
      deduction on your tax return unless we confirm otherwise with you in
      writing.
    </p>
  );
}
