import { NextResponse } from 'next/server';
import { ContactSchema } from '@/lib/validations';
import { sendContactEmail } from '@/lib/mail';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = ContactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: result.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    // If Resend is not configured, log and return success (dev mode)
    if (!process.env.RESEND_API_KEY) {
      console.log('Contact form submission (RESEND_API_KEY not set):', result.data);
      return NextResponse.json({ success: true, message: 'Message received (demo mode).' });
    }

    await sendContactEmail(result.data);
    return NextResponse.json({ success: true, message: 'Email sent successfully.' });
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json({ error: 'Failed to send email.' }, { status: 500 });
  }
}
