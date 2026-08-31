import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { to, subject, message, senderName } = await request.json();

    if (!to || !subject || !message) {
      return NextResponse.json(
        { error: "Missing required fields: to, subject, message" },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        { error: "SMTP credentials not configured in environment variables." },
        { status: 500 }
      );
    }

    // Configure the transporter with Gmail SMTP
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    // Send the email
    await transporter.sendMail({
      from: `"${senderName || 'Abhijit Patra'}" <${smtpUser}>`,
      to: to,
      subject: subject,
      text: message,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #7c3aed; border-bottom: 1px solid #eee; padding-bottom: 10px; font-weight: bold;">Portfolio Mailer</h2>
          <p style="margin-bottom: 8px;"><strong>From:</strong> ${senderName || 'Abhijit Patra'} (${smtpUser})</p>
          <p style="margin-bottom: 8px;"><strong>To:</strong> ${to}</p>
          <p style="margin-bottom: 8px;"><strong>Subject:</strong> ${subject}</p>
          <div style="margin-top: 20px; padding: 15px; background-color: #f9fafb; border-radius: 5px; border-left: 4px solid #7c3aed; white-space: pre-wrap; font-size: 14px; line-height: 1.6;">
${message}
          </div>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0 20px;" />
          <p style="font-size: 11px; color: #9ca3af; text-align: center;">This email was sent directly from your portfolio mailer utility.</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true, message: "Email sent successfully!" });
  } catch (error: any) {
    console.error("SMTP Mailer Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to send email" },
      { status: 500 }
    );
  }
}
