import { NextResponse } from "next/server";
import { contactReasons } from "@/data/config";
import { isSmtpConfigured, sendContactEmail } from "@/lib/mail";

type ContactBody = {
  fullName?: string;
  phone?: string;
  email?: string;
  reason?: string;
  reasonLabel?: string;
  message?: string;
  eligibilityAck?: boolean;
};

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  if (!isSmtpConfigured()) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured on the server. Please call or email the ministry directly.",
      },
      { status: 503 }
    );
  }

  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const fullName = body.fullName?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const reason = body.reason?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  const eligibilityAck = Boolean(body.eligibilityAck);

  const reasonLabel =
    contactReasons.find((item) => item.value === reason)?.label ??
    body.reasonLabel?.trim() ??
    reason;

  if (!fullName) {
    return NextResponse.json({ error: "Full name is required." }, { status: 400 });
  }
  if (!phone) {
    return NextResponse.json({ error: "Phone number is required." }, { status: 400 });
  }
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
  }
  if (!reason) {
    return NextResponse.json({ error: "Reason for contact is required." }, { status: 400 });
  }
  if (!message) {
    return NextResponse.json({ error: "Message is required." }, { status: 400 });
  }
  if (!eligibilityAck) {
    return NextResponse.json(
      { error: "Please confirm eligibility and availability." },
      { status: 400 }
    );
  }

  try {
    await sendContactEmail({
      fullName,
      phone,
      email,
      reasonLabel,
      message,
      eligibilityAck,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form SMTP error:", error);
    return NextResponse.json(
      {
        error:
          "Your message could not be sent right now. Please call or email the ministry directly.",
      },
      { status: 500 }
    );
  }
}
