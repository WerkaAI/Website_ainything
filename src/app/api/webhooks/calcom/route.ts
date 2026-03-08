import { NextRequest, NextResponse } from 'next/server';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { sendEmail } from '@/lib/email/resend';

export const runtime = 'nodejs';

type CalcomWebhookPayload = {
  triggerEvent?: string;
  type?: string;
  bookingId?: number | string;
  payload?: any;
  [key: string]: unknown;
};

function getSignatureFromHeaders(request: NextRequest): string | null {
  return (
    request.headers.get('x-cal-signature-256') ||
    request.headers.get('x-cal-signature') ||
    request.headers.get('cal-signature-256') ||
    null
  );
}

function normalizeSignature(signature: string): string {
  return signature.startsWith('sha256=') ? signature.slice(7) : signature;
}

function verifySignature(rawBody: string, signature: string, secret: string): boolean {
  const digest = createHmac('sha256', secret).update(rawBody).digest('hex');
  const normalized = normalizeSignature(signature);

  try {
    return timingSafeEqual(Buffer.from(digest), Buffer.from(normalized));
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const secret = process.env.CALCOM_WEBHOOK_SECRET;
  const signature = getSignatureFromHeaders(request);

  if (!secret) {
    return NextResponse.json(
      { error: 'CALCOM_WEBHOOK_SECRET is not configured' },
      { status: 500 }
    );
  }

  if (!signature || !verifySignature(rawBody, signature, secret)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  let payload: CalcomWebhookPayload = {};

  try {
    payload = JSON.parse(rawBody) as CalcomWebhookPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  const eventName = payload.triggerEvent || payload.type || 'unknown';
  const bookingData = payload.payload || {};
  const ownerEmail = process.env.CONTACT_TO_EMAIL || 'kontakt@ainything.com';

  console.log('[calcom:webhook] event received', {
    eventName,
    bookingId: payload.bookingId,
  });

  // Logika biznesowa w zależności od typu zdarzenia
  switch (eventName) {
    case 'BOOKING_CREATED':
      // DEFERRED: Persist booking to DB (Prisma/Supabase) — blocked on DB integration decision
      // DEFERRED: Update waitlist status if applicable — blocked on DB integration decision
      console.log(`[calcom:webhook] Processing new booking: ${payload.bookingId}`);
      
      // Safety Net: Powiadomienie e-mail do właścicielki o nowej rezerwacji
      await sendEmail({
        to: ownerEmail,
        subject: `Nowa rezerwacja: ${bookingData.title || 'Wizyta'}`,
        html: `
          <h2>Nowa rezerwacja w systemie Cal.com</h2>
          <p><strong>Wydarzenie:</strong> ${bookingData.title || 'Brak tytułu'}</p>
          <p><strong>Kiedy:</strong> ${bookingData.startTime} - ${bookingData.endTime}</p>
          <p><strong>Pacjent:</strong> ${bookingData.attendees?.[0]?.name || 'Brak imienia'} (${bookingData.attendees?.[0]?.email || 'Brak emaila'})</p>
          <hr />
          <p><em>Safety Net: Zaloguj się do Google Calendar, aby upewnić się, że nie ma konfliktu z portalami zewnętrznymi (ZnanyLekarz/Booksy).</em></p>
        `,
      });
      break;

    case 'BOOKING_CANCELLED':
      // DEFERRED: Mark booking as cancelled in DB — blocked on DB integration decision
      // DEFERRED: Notify waitlist about freed slot — blocked on DB integration decision
      console.log(`[calcom:webhook] Processing cancelled booking: ${payload.bookingId}`);
      
      await sendEmail({
        to: ownerEmail,
        subject: `Anulowana rezerwacja: ${bookingData.title || 'Wizyta'}`,
        html: `
          <h2>Rezerwacja została anulowana</h2>
          <p><strong>Wydarzenie:</strong> ${bookingData.title || 'Brak tytułu'}</p>
          <p><strong>Kiedy:</strong> ${bookingData.startTime} - ${bookingData.endTime}</p>
          <p><strong>Pacjent:</strong> ${bookingData.attendees?.[0]?.name || 'Brak imienia'} (${bookingData.attendees?.[0]?.email || 'Brak emaila'})</p>
          <hr />
          <p><em>Termin został zwolniony w kalendarzu. Możesz powiadomić pacjentów z listy rezerwowej.</em></p>
        `,
      });
      break;

    case 'BOOKING_RESCHEDULED':
      // DEFERRED: Update booking date in DB — blocked on DB integration decision
      console.log(`[calcom:webhook] Processing rescheduled booking: ${payload.bookingId}`);
      break;

    default:
      console.log(`[calcom:webhook] Unhandled event type: ${eventName}`);
  }

  return NextResponse.json({ ok: true, eventName }, { status: 200 });
}
