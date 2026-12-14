import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = sanitize(body?.name, 80);
    const email = sanitize(body?.email, 120);
    const subject = sanitize(body?.subject, 120);
    const message = sanitize(body?.message, 2000);

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please provide your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (subject.length < 3) {
      return NextResponse.json(
        { error: "Please provide a subject (at least 3 characters)." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please provide a message (at least 10 characters)." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail = process.env.EMAIL_FROM;

    if (!apiKey || !toEmail || !fromEmail) {
      console.error("Contact email configuration is missing.");

      return NextResponse.json(
        { error: "Email service is not configured. Please try again later." },
        { status: 500 }
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

    const resendResponse = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `Portfolio Enquiry: ${subject}`,
          html: `
            <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:24px;color:#222;">
              <h2 style="color:#e50914;">New Portfolio Enquiry</h2>
              <p>You have received a new message from your portfolio website.</p>
              <hr style="border:0;border-top:1px solid #ddd;margin:20px 0;" />
              <p><strong>Name:</strong> ${safeName}</p>
              <p><strong>Email:</strong> ${safeEmail}</p>
              <p><strong>Subject:</strong> ${safeSubject}</p>
              <div style="background:#f5f5f5;padding:16px;border-radius:8px;">
                <strong>Message:</strong>
                <p style="line-height:1.6;">${safeMessage}</p>
              </div>
              <p style="color:#777;font-size:12px;margin-top:24px;">
                Sent through your portfolio contact form.
              </p>
            </div>
          `,
          text: `New Portfolio Enquiry

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}`,
        }),
      }
    );

    const result = await resendResponse.json();

    if (!resendResponse.ok) {
      console.error("Resend email error:", result);

      return NextResponse.json(
        { error: "Unable to send your message. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Thank you! Your message has been successfully sent.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}
