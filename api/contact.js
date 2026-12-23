import nodemailer from 'nodemailer';

// Simple in-memory rate limiter (per serverless instance)
const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_MAX_REQUESTS = 5;
const ipRequests = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function stripHeaderInjection(value) {
  return String(value || '')
    .replace(/[\r\n]+/g, ' ')
    .trim();
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,20}$/;

function validatePayload(body) {
  const errors = {};
  const isQuick = body.mode === 'quick';

  const fullName = stripHeaderInjection(body.fullName);
  const email = stripHeaderInjection(body.email);
  const phone = stripHeaderInjection(body.phone);
  const company = stripHeaderInjection(body.company);
  const service = isQuick
    ? 'General Enquiry'
    : stripHeaderInjection(body.service);
  const subject = isQuick
    ? 'Website Contact Form Enquiry'
    : stripHeaderInjection(body.subject);
  const message = String(body.message || '').trim();
  const honeypot = String(body.website || '').trim();

  if (honeypot.length > 0) {
    return { isSpam: true, errors: {} };
  }

  if (!fullName || fullName.length < 2 || fullName.length > 100) {
    errors.fullName = 'Full name must be between 2 and 100 characters.';
  }
  if (!email || !EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = 'Please provide a valid email address.';
  }
  if (!isQuick) {
    if (phone && !PHONE_REGEX.test(phone)) {
      errors.phone = 'Please provide a valid phone number.';
    }
    if (company.length > 120) {
      errors.company = 'Company name must be 120 characters or fewer.';
    }
    if (!service || service.length > 120) {
      errors.service = 'Please select a service.';
    }
    if (!subject || subject.length < 3 || subject.length > 160) {
      errors.subject = 'Subject must be between 3 and 160 characters.';
    }
  }
  if (!message || message.length < 10 || message.length > 3000) {
    errors.message = 'Message must be between 10 and 3000 characters.';
  }

  return {
    isSpam: false,
    errors,
    sanitized: { fullName, email, phone, company, service, subject, message },
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  // Enforce reasonable request-size limit (20 KB)
  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > 20 * 1024) {
    return res.status(413).json({ error: 'Request payload is too large.' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp = (Array.isArray(forwarded) ? forwarded[0] : forwarded || '')
    .split(',')[0]
    .trim() || req.socket?.remoteAddress || 'unknown';

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many enquiries submitted recently. Please try again later.',
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }
  }

  if (!body || typeof body !== 'object') {
    return res.status(400).json({ error: 'Invalid request payload.' });
  }

  const { isSpam, errors, sanitized } = validatePayload(body);

  if (isSpam) {
    return res.status(400).json({ error: 'Submission rejected.' });
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      error: 'Please check the form fields and try again.',
      fieldErrors: errors,
    });
  }

  // Verify SMTP configuration
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS,
    CONTACT_RECEIVER_EMAIL,
    CONTACT_SENDER_EMAIL,
  } = process.env;

  if (
    !SMTP_HOST ||
    !SMTP_PORT ||
    !SMTP_USER ||
    !SMTP_PASS ||
    !CONTACT_RECEIVER_EMAIL ||
    !CONTACT_SENDER_EMAIL
  ) {
    console.error('[contact-api] Missing required SMTP environment variables.');
    return res.status(503).json({
      error: 'Email service is currently unavailable. Please configure SMTP settings.',
    });
  }

  const portNumber = Number(SMTP_PORT);
  const useSecure = SMTP_SECURE === 'true' || portNumber === 465;

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: portNumber,
    secure: useSecure,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  const timestamp = new Date().toISOString();
  const safeName = escapeHtml(sanitized.fullName);
  const safeEmail = escapeHtml(sanitized.email);
  const safePhone = escapeHtml(sanitized.phone || 'Not provided');
  const safeCompany = escapeHtml(sanitized.company || 'Not provided');
  const safeService = escapeHtml(sanitized.service);
  const safeSubject = escapeHtml(sanitized.subject);
  const safeMessageHtml = escapeHtml(sanitized.message).replace(/\n/g, '<br />');

  try {
    // 1. Send business notification to WeJAG receiver email
    await transporter.sendMail({
      from: `"WeJAG Technologies Website" <${CONTACT_SENDER_EMAIL}>`,
      to: CONTACT_RECEIVER_EMAIL,
      replyTo: sanitized.email,
      subject: `[Website Enquiry] ${sanitized.subject} (${sanitized.service})`,
      text: [
        'New Website Enquiry — WeJAG Technologies',
        '----------------------------------------',
        `Name: ${sanitized.fullName}`,
        `Email: ${sanitized.email}`,
        `Phone: ${sanitized.phone || 'Not provided'}`,
        `Company: ${sanitized.company || 'Not provided'}`,
        `Service Interested In: ${sanitized.service}`,
        `Subject: ${sanitized.subject}`,
        `Submitted At (UTC): ${timestamp}`,
        '',
        'Message:',
        sanitized.message,
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; color: #111820; max-width: 640px; margin: 0 auto;">
          <div style="background: #163A50; color: #FFFFFF; padding: 20px 24px; border-radius: 8px 8px 0 0;">
            <h2 style="margin: 0; font-size: 18px;">New Website Enquiry — WeJAG Technologies</h2>
          </div>
          <div style="border: 1px solid #EAF1F5; padding: 24px; border-radius: 0 0 8px 8px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 6px 0; color: #53758A; width: 160px;"><strong>Full Name:</strong></td><td>${safeName}</td></tr>
              <tr><td style="padding: 6px 0; color: #53758A;"><strong>Email:</strong></td><td>${safeEmail}</td></tr>
              <tr><td style="padding: 6px 0; color: #53758A;"><strong>Phone:</strong></td><td>${safePhone}</td></tr>
              <tr><td style="padding: 6px 0; color: #53758A;"><strong>Company:</strong></td><td>${safeCompany}</td></tr>
              <tr><td style="padding: 6px 0; color: #53758A;"><strong>Service:</strong></td><td>${safeService}</td></tr>
              <tr><td style="padding: 6px 0; color: #53758A;"><strong>Subject:</strong></td><td>${safeSubject}</td></tr>
              <tr><td style="padding: 6px 0; color: #53758A;"><strong>Timestamp (UTC):</strong></td><td>${timestamp}</td></tr>
            </table>
            <hr style="border: none; border-top: 1px solid #EAF1F5; margin: 18px 0;" />
            <p style="margin: 0 0 8px; color: #53758A; font-size: 13px;"><strong>Message:</strong></p>
            <p style="margin: 0; line-height: 1.6; font-size: 14px;">${safeMessageHtml}</p>
          </div>
        </div>
      `,
    });

    // 2. Send customer acknowledgement email
    await transporter.sendMail({
      from: `"WeJAG Technologies" <${CONTACT_SENDER_EMAIL}>`,
      to: sanitized.email,
      subject: 'Thank you for contacting WeJAG Technologies',
      text: [
        `Hello ${sanitized.fullName},`,
        '',
        'Thank you for contacting WeJAG Technologies.',
        'We confirm that your enquiry has been received.',
        '',
        `Subject: ${sanitized.subject}`,
        `Service Interested In: ${sanitized.service}`,
        '',
        'Our team will review your message and respond to you.',
        '',
        'Best regards,',
        'WeJAG Technologies',
        'BUILD. INNOVATE. GROW.',
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; color: #111820; max-width: 600px; margin: 0 auto;">
          <div style="background: #163A50; color: #FFFFFF; padding: 20px 24px; border-radius: 8px 8px 0 0;">
            <h2 style="margin: 0; font-size: 18px;">WeJAG Technologies</h2>
            <p style="margin: 4px 0 0; font-size: 11px; letter-spacing: 2px; color: #FFA51F;">BUILD. INNOVATE. GROW.</p>
          </div>
          <div style="border: 1px solid #EAF1F5; padding: 24px; border-radius: 0 0 8px 8px; font-size: 14px; line-height: 1.6;">
            <p>Hello ${safeName},</p>
            <p>Thank you for contacting <strong>WeJAG Technologies</strong>.</p>
            <p>This email confirms that your enquiry regarding <strong>${safeSubject}</strong> (${safeService}) has been received.</p>
            <p>Our team will review your message and respond to you.</p>
            <p style="margin-top: 24px; color: #53758A;">
              Best regards,<br />
              <strong style="color: #163A50;">WeJAG Technologies</strong>
            </p>
          </div>
        </div>
      `,
    });

    return res.status(200).json({
      success: true,
      message: 'Your enquiry has been sent successfully.',
    });
  } catch (err) {
    console.error('[contact-api] Failed to send email:', err?.code || 'SMTP_ERROR');
    return res.status(500).json({
      error: 'Unable to send your enquiry right now. Please try again later.',
    });
  }
}
