import 'server-only';
import { Resend } from 'resend';

export async function sendContactEmail(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const to = process.env.CONTACT_EMAIL || 'lakhanpurohit27@hotmail.com';

  const { error } = await resend.emails.send({
    from:    process.env.RESEND_FROM || 'onboarding@resend.dev',
    to,
    replyTo: data.email,
    subject: `[Portfolio] ${data.subject}`,
    text:    `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
    html: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 16px">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;border-radius:20px;overflow:hidden;box-shadow:0 8px 32px rgba(37,99,235,0.12)">

        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#1d4ed8 0%,#4f46e5 50%,#7c3aed 100%);padding:40px 36px 32px">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td>
                  <div style="display:inline-block;background:rgba(255,255,255,0.15);border-radius:12px;padding:10px 14px;margin-bottom:20px">
                    <span style="font-size:22px;font-weight:900;color:#fff;letter-spacing:-0.5px">LS</span>
                  </div>
                  <h1 style="margin:0 0 6px;font-size:24px;font-weight:800;color:#fff;letter-spacing:-0.3px">New Contact Message</h1>
                  <p style="margin:0;font-size:14px;color:rgba(255,255,255,0.75)">Someone reached out via your portfolio site</p>
                </td>
                <td align="right" valign="top">
                  <div style="background:rgba(255,255,255,0.12);border-radius:50%;width:56px;height:56px;text-align:center;line-height:56px;font-size:28px">✉️</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Sender info cards -->
        <tr>
          <td style="background:#fff;padding:32px 36px 0">
            <p style="margin:0 0 16px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#94a3b8">Sender Details</p>
            <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:14px;overflow:hidden">
              <!-- Name row -->
              <tr style="border-bottom:1px solid #f1f5f9">
                <td style="padding:14px 18px;width:40px;vertical-align:middle">
                  <div style="width:36px;height:36px;border-radius:9px;background:linear-gradient(135deg,#2563eb,#4f46e5);text-align:center;line-height:36px;font-size:16px">👤</div>
                </td>
                <td style="padding:14px 18px 14px 4px;vertical-align:middle">
                  <p style="margin:0;font-size:10px;color:#94a3b8;text-transform:uppercase;letter-spacing:1px;font-weight:600">Name</p>
                  <p style="margin:4px 0 0;font-size:15px;font-weight:700;color:#0f172a">${data.name}</p>
                </td>
              </tr>
              <!-- Email row -->
              <tr style="border-bottom:1px solid #f1f5f9">
                <td style="padding:14px 18px;width:40px;vertical-align:middle">
                  <div style="width:36px;height:36px;border-radius:9px;background:linear-gradient(135deg,#4f46e5,#7c3aed);text-align:center;line-height:36px;font-size:16px">📧</div>
                </td>
                <td style="padding:14px 18px 14px 4px;vertical-align:middle">
                  <p style="margin:0;font-size:10px;color:#94a3b8;text-transform:uppercase;letter-spacing:1px;font-weight:600">Email</p>
                  <a href="mailto:${data.email}" style="display:block;margin:4px 0 0;font-size:15px;font-weight:700;color:#2563eb;text-decoration:none">${data.email}</a>
                </td>
              </tr>
              <!-- Subject row -->
              <tr>
                <td style="padding:14px 18px;width:40px;vertical-align:middle">
                  <div style="width:36px;height:36px;border-radius:9px;background:linear-gradient(135deg,#7c3aed,#6d28d9);text-align:center;line-height:36px;font-size:16px">💬</div>
                </td>
                <td style="padding:14px 18px 14px 4px;vertical-align:middle">
                  <p style="margin:0;font-size:10px;color:#94a3b8;text-transform:uppercase;letter-spacing:1px;font-weight:600">Subject</p>
                  <p style="margin:4px 0 0;font-size:15px;font-weight:700;color:#0f172a">${data.subject}</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Message -->
        <tr>
          <td style="background:#fff;padding:24px 36px">
            <p style="margin:0 0 12px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#94a3b8">Message</p>
            <div style="background:#f8fafc;border-left:3px solid #2563eb;border-radius:0 12px 12px 0;padding:20px 22px">
              <p style="margin:0;font-size:15px;line-height:1.75;color:#334155;white-space:pre-wrap">${data.message}</p>
            </div>
          </td>
        </tr>

        <!-- Reply CTA -->
        <tr>
          <td style="background:#fff;padding:0 36px 32px;text-align:center">
            <a href="mailto:${data.email}?subject=Re: ${data.subject}" style="display:inline-block;background:linear-gradient(135deg,#2563eb,#7c3aed);color:#fff;font-size:14px;font-weight:700;text-decoration:none;padding:13px 32px;border-radius:100px;letter-spacing:0.2px">Reply to ${data.name} →</a>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#f8fafc;border-top:1px solid #e2e8f0;padding:20px 36px;text-align:center">
            <p style="margin:0;font-size:12px;color:#94a3b8">Sent from your portfolio contact form &bull; <a href="#" style="color:#94a3b8;text-decoration:none">lakhan-sharma.dev</a></p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`,
  });

  if (error) throw new Error(`Resend error: ${error.message}`);
}
