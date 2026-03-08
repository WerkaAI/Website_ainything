import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export interface SendEmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
}

export async function sendEmail({ to, subject, html, replyTo }: SendEmailOptions) {
  if (!process.env.RESEND_API_KEY) {
    console.warn('[Email] RESEND_API_KEY is not set. Skipping email send.');
    return { success: false, error: 'RESEND_API_KEY is not set' };
  }

  const from = process.env.CONTACT_FROM_EMAIL || 'Powiadomienia <onboarding@resend.dev>';

  try {
    const data = await resend.emails.send({
      from,
      to,
      subject,
      html,
      reply_to: replyTo,
    });

    return { success: true, data };
  } catch (error) {
    console.error('[Email] Failed to send email:', error);
    return { success: false, error };
  }
}
