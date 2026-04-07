import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";

type ContactApiResponse = {
  ok: boolean;
  message: string;
};

const requiredEnv = ["CONTACT_TO_EMAIL", "CONTACT_FROM_EMAIL"] as const;

function getMissingEnvVars(): string[] {
  return requiredEnv.filter((key) => !process.env[key]);
}

async function sendViaResend(payload: {
  to: string;
  from: string;
  subject: string;
  html: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured.");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Resend error: ${response.status} ${text}`);
  }
}

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const parsed = contactSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json<ContactApiResponse>(
        {
          ok: false,
          message: parsed.error.issues[0]?.message ?? "Invalid request payload.",
        },
        { status: 400 }
      );
    }

    const missingVars = getMissingEnvVars();
    if (missingVars.length > 0) {
      return NextResponse.json<ContactApiResponse>(
        {
          ok: false,
          message: `Server misconfiguration: missing ${missingVars.join(", ")}.`,
        },
        { status: 500 }
      );
    }

    const data = parsed.data;

    const subject = `New DHL Business Inquiry from ${data.fullName}`;
    const to = process.env.CONTACT_TO_EMAIL as string;
    const from = process.env.CONTACT_FROM_EMAIL as string;

    const html = `
      <h2>New Business Shipping Inquiry</h2>
      <p><strong>Full name:</strong> ${data.fullName}</p>
      <p><strong>Company:</strong> ${data.company}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone ?? "N/A"}</p>
      <p><strong>Shipment type:</strong> ${data.shipmentType ?? "N/A"}</p>
      <p><strong>Monthly volume:</strong> ${data.monthlyVolume}</p>
      <p><strong>Lanes:</strong> ${data.lanes ?? "N/A"}</p>
      <p><strong>Origin:</strong> ${data.origin ?? "N/A"}</p>
      <p><strong>Destinations:</strong> ${data.destinations ?? "N/A"}</p>
      <hr />
      <p><strong>Message:</strong></p>
      <p>${data.message.replace(/\n/g, "<br />")}</p>
    `;

    await sendViaResend({ to, from, subject, html });

    return NextResponse.json<ContactApiResponse>(
      { ok: true, message: "Inquiry submitted successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json<ContactApiResponse>(
      {
        ok: false,
        message: "Unable to process your request at this time.",
      },
      { status: 500 }
    );
  }
}
