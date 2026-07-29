/* ============================================================
   JHIGU CASA — booking request → email
   Fires whenever the site writes a new `bookings` document, and
   emails it to jhigutech@gmail.com as a table. Sent through our
   own Gmail SMTP (nodemailer) — no third-party relay.

   The Gmail app password is held in a Functions secret, GMAIL_PASS
   (set with: firebase functions:secrets:set GMAIL_PASS). The
   address itself is the non-secret GMAIL_USER below.
   ============================================================ */

const { onDocumentCreated } = require('firebase-functions/v2/firestore')
const { defineSecret } = require('firebase-functions/params')
const logger = require('firebase-functions/logger')
const nodemailer = require('nodemailer')

const GMAIL_USER = 'jhigutech@gmail.com' // the mailbox that SENDS (holds the app password)
const MAIL_TO = 'jhigucasa@gmail.com'    // where booking requests are delivered
const GMAIL_PASS = defineSecret('GMAIL_PASS')

const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

// Region must match the Firestore database location (asia-south2) so the
// document-create trigger doesn't hop across regions.
exports.emailBooking = onDocumentCreated(
  { document: 'bookings/{id}', region: 'asia-south2', secrets: [GMAIL_PASS] },
  async (event) => {
    const b = event.data?.data() || {}

    const rows = [
      ['Name', b.name],
      ['Email', b.email],
      ['Phone', b.phone],
      ['WhatsApp', b.whatsapp],
      ['Viber', b.viber],
      ['Arrival', b.arrival],
      ['Departure', b.departure],
      ['Nights', b.nights],
      ['Guests', `${b.adults || '?'} adult(s), ${b.children || '0'} child(ren)`],
      ['From', b.source],
      ['Details', b.details],
    ].filter(([, v]) => v != null && String(v).trim() !== '')

    const tableRows = rows
      .map(
        ([k, v]) =>
          `<tr>
             <td style="padding:9px 14px;border:1px solid #e2e0d8;background:#f4f2ea;font-weight:600;white-space:nowrap;vertical-align:top;">${esc(k)}</td>
             <td style="padding:9px 14px;border:1px solid #e2e0d8;">${esc(v)}</td>
           </tr>`
      )
      .join('')

    const html = `
      <div style="font-family:Arial,Helvetica,sans-serif;color:#1e2a1c;max-width:640px;margin:0 auto;">
        <h2 style="font-weight:600;margin:0 0 4px;">New booking request</h2>
        <p style="margin:0 0 16px;color:#66735a;font-size:14px;">Jhigu Casa · Kirtipur${
          b.nights ? ` — ${esc(b.nights)} night(s)` : ''
        }</p>
        <table style="border-collapse:collapse;width:100%;font-size:14px;">${tableRows}</table>
        <p style="margin:16px 0 0;color:#8a927e;font-size:12px;">Sent automatically from the Jhigu Casa site.</p>
      </div>`

    const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n')

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: GMAIL_USER, pass: GMAIL_PASS.value() },
    })

    await transporter.sendMail({
      from: `Jhigu Casa Bookings <${GMAIL_USER}>`,
      to: MAIL_TO,
      replyTo: b.email || undefined,
      subject: `Booking request — ${b.name || 'a guest'}`,
      text,
      html,
    })

    logger.info('Booking email sent', { id: event.params.id, name: b.name })
  }
)
