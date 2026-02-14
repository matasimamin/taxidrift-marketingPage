import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

const SUBJECT_LABELS: Record<string, string> = {
  demo: "Boka demo",
  support: "Support",
  pricing: "Pris/offert",
  other: "Annat",
};

const requiredEnv = [
  "EMAIL_HOST",
  "EMAIL_PORT",
  "EMAIL_USER",
  "EMAIL_PASS",
  "CONTACT_TO",
];

let transporter = createTransport();

function createTransport() {
  const missing = requiredEnv.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    console.error("Missing email env variables", missing);
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: Number(process.env.EMAIL_PORT) === 465,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

type ContactPayload = {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
};

export async function POST(req: Request) {
  try {
    const data = (await req.json()) as Partial<ContactPayload>;
    const { name, email, subject, message } = data;

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    if (!transporter) {
      transporter = createTransport();
    }

    if (!transporter) {
      return NextResponse.json(
        { error: "Email service is not configured" },
        { status: 500 },
      );
    }

    const subjectLabel = SUBJECT_LABELS[subject] ?? subject;

    await transporter.sendMail({
      from: process.env.EMAIL_FROM ?? process.env.EMAIL_USER,
      to: process.env.CONTACT_TO ?? process.env.EMAIL_USER,
      replyTo: email,
      subject: `TaxiDrift kontakt: ${subjectLabel}`,
      text: formatPlainText({ ...data } as ContactPayload),
      html: formatHtml({ ...data } as ContactPayload, subjectLabel),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to send contact email", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 },
    );
  }
}

function formatPlainText(payload: ContactPayload) {
  return [
    `Namn: ${payload.name}`,
    `Företag/Åkeri: ${payload.company || "-"}`,
    `E-post: ${payload.email}`,
    `Telefon: ${payload.phone || "-"}`,
    `Ärende: ${SUBJECT_LABELS[payload.subject] ?? payload.subject}`,
    "",
    payload.message,
  ].join("\n");
}

function formatHtml(payload: ContactPayload, subjectLabel: string) {
  return `
    <div>
      <p><strong>Namn:</strong> ${payload.name}</p>
      <p><strong>Företag/Åkeri:</strong> ${payload.company || "-"}</p>
      <p><strong>E-post:</strong> ${payload.email}</p>
      <p><strong>Telefon:</strong> ${payload.phone || "-"}</p>
      <p><strong>Ärende:</strong> ${subjectLabel}</p>
      <p><strong>Meddelande:</strong></p>
      <p>${payload.message.replace(/\n/g, "<br/>")}</p>
    </div>
  `;
}
