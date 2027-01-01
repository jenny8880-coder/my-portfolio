import { NextRequest, NextResponse } from 'next/server';

// Messages always go to this address. Never take the recipient from the browser.
const CONTACT_EMAIL = 'jenny8880@gmail.com';

// Visitor input must be escaped before it goes into the HTML email.
function escapeHtml(value: unknown): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, message } = body;

    // Validate required fields
    if (!firstName || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Use Resend API to send email
    // You'll need to set RESEND_API_KEY in your environment variables
    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    
    if (!RESEND_API_KEY) {
      // Log the email details for debugging
      console.log('⚠️ RESEND_API_KEY not set - email not sent');
      console.log('Email would be sent to:', CONTACT_EMAIL);
      console.log('Subject: Contact from Portfolio');
      console.log('Body:', {
        firstName,
        lastName,
        email,
        phone: phone || 'Not provided',
        message
      });
      
      // Return error so user knows email wasn't sent
      return NextResponse.json(
        { 
          error: 'Email service not configured. Please set RESEND_API_KEY environment variable.',
          message: 'Email not sent - service not configured'
        },
        { status: 500 }
      );
    }

    // Send email using Resend
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>', // Update with your verified domain
        to: CONTACT_EMAIL,
        reply_to: email,
        subject: 'Contact from Portfolio',
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>First Name:</strong> ${escapeHtml(firstName)}</p>
          <p><strong>Last Name:</strong> ${escapeHtml(lastName || 'Not provided')}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone || 'Not provided')}</p>
          <h3>Message:</h3>
          <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
        `,
        text: `
New Contact Form Submission

First Name: ${firstName}
Last Name: ${lastName || 'Not provided'}
Email: ${email}
Phone: ${phone || 'Not provided'}

Message:
${message}
        `,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('Resend API error:', error);
      throw new Error(error.message || 'Failed to send email');
    }

    const data = await response.json();
    return NextResponse.json(
      { message: 'Email sent successfully', id: data.id },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
