import { z } from 'zod';

const DEFAULT_TO_EMAIL = 'dpgond.official@gmail.com';
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

// Best-effort only: serverless instances do not share memory
const hits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  const limited = list.length >= MAX_REQUESTS;
  if (!limited) list.push(now);
  hits.set(key, list);
  return limited;
}

const schema = z.object({
  fullName: z.string().trim().min(2, 'Please provide your full name.').max(120),
  email: z.string().trim().email('Please provide a valid email address.').max(200),
  subject: z.string().trim().min(3, 'Please provide a subject.').max(180),
  message: z.string().trim().min(15, 'Message must be at least 15 characters.').max(5000),
  company: z.string().optional().default(''),
  elapsedMs: z.number().optional().default(0),
});

const clean = (v: string) => v.replace(/[\r\n]+/g, ' ').trim();

function formspreeUrl(raw: string | undefined): string | null {
  if (!raw?.trim()) return null;
  try {
    const u = new URL(raw.trim());
    const ok = u.protocol === 'https:' && ['formspree.io', 'www.formspree.io'].includes(u.hostname);
    return ok ? u.toString() : null;
  } catch {
    return null;
  }
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const ip = String(req.headers['x-forwarded-for'] ?? 'unknown').split(',')[0].trim();
  if (isRateLimited(ip)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many messages sent recently. Please wait a few minutes or email directly.',
    });
  }

  let body: unknown;
  try {
    body = req.body;
  } catch {
    return res.status(400).json({ ok: false, error: 'Invalid form submission.' });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message ?? 'Invalid form submission.',
    });
  }

  const { fullName, email, subject, message, company, elapsedMs } = parsed.data;

  if (company.trim()) {
    return res.status(400).json({ ok: false, error: 'Submission could not be verified.' });
  }
  if (elapsedMs > 0 && elapsedMs < 1500) {
    return res.status(400).json({
      ok: false,
      error: 'Please take a moment to review your message before sending.',
    });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const formspree = formspreeUrl(process.env.FORMSPREE_ENDPOINT);

  if (!resendKey && !formspree) {
    return res.status(503).json({
      ok: false,
      configured: false,
      error: `Email delivery is not configured yet. Please email ${toEmail} directly.`,
    });
  }

  try {
    const response = resendKey
      ? await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>',
            to: [toEmail],
            reply_to: clean(email),
            subject: clean(`[Portfolio] ${subject}`),
            text: [
              `Name: ${clean(fullName)}`,
              `Email: ${clean(email)}`,
              `Subject: ${clean(subject)}`,
              '',
              message,
            ].join('\n'),
          }),
        })
      : await fetch(formspree as string, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: clean(fullName),
            email: clean(email),
            subject: clean(subject),
            message,
          }),
        });

    if (!response.ok) {
      return res.status(502).json({
        ok: false,
        error: `Your message could not be delivered. Please email ${toEmail} directly.`,
      });
    }
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({
      ok: false,
      error: `Unable to reach the email service. Please email ${toEmail} directly.`,
    });
  }
}