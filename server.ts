import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { z } from 'zod';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DEFAULT_TO_EMAIL = 'dpgond.official@gmail.com';
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const rateLimitStore = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(clientKey) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(clientKey, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(clientKey, timestamps);

  // Periodic cleanup to avoid unbounded map growth
  if (rateLimitStore.size > 2000) {
    for (const [key, list] of rateLimitStore.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) rateLimitStore.delete(key);
      else rateLimitStore.set(key, fresh);
    }
  }
  return false;
}

const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Please provide your full name.').max(120),
  email: z.string().trim().email('Please provide a valid email address.').max(200),
  subject: z.string().trim().min(3, 'Please provide a subject.').max(180),
  message: z.string().trim().min(15, 'Message must be at least 15 characters.').max(5000),
  company: z.string().optional().default(''),
  elapsedMs: z.number().optional().default(0),
});

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function getAllowedFormspreeUrl(raw: string | undefined): string | null {
  if (!raw || !raw.trim()) return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== 'https:') return null;
    if (parsed.hostname !== 'formspree.io' && parsed.hostname !== 'www.formspree.io') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const emailConfigured = Boolean(
      process.env.RESEND_API_KEY?.trim() ||
        getAllowedFormspreeUrl(process.env.FORMSPREE_ENDPOINT)
    );
    res.json({ ok: true, emailConfigured });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp =
      (req.headers['x-forwarded-for'] as string | undefined)?.split(',')[0]?.trim() ||
      req.ip ||
      'unknown';

    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many messages sent recently. Please wait a few minutes or email directly.',
      });
      return;
    }

    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message ?? 'Invalid form submission.';
      res.status(400).json({ ok: false, error: firstError });
      return;
    }

    const { fullName, email, subject, message, company, elapsedMs } = parsed.data;

    // Honeypot / bot timing guard
    if (company && company.trim().length > 0) {
      res.status(400).json({ ok: false, error: 'Submission could not be verified.' });
      return;
    }
    if (typeof elapsedMs === 'number' && elapsedMs > 0 && elapsedMs < 1500) {
      res.status(400).json({
        ok: false,
        error: 'Please take a moment to review your message before sending.',
      });
      return;
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const resendFrom =
      process.env.RESEND_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
    const formspreeUrl = getAllowedFormspreeUrl(process.env.FORMSPREE_ENDPOINT);

    if (resendApiKey) {
      try {
        const cleanSubject = sanitizeHeaderValue(`[Portfolio] ${subject}`);
        const textBody = [
          `Name: ${sanitizeHeaderValue(fullName)}`,
          `Email: ${sanitizeHeaderValue(email)}`,
          `Subject: ${sanitizeHeaderValue(subject)}`,
          '',
          message,
        ].join('\n');

        const apiRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: resendFrom,
            to: [toEmail],
            reply_to: sanitizeHeaderValue(email),
            subject: cleanSubject,
            text: textBody,
          }),
        });

        if (!apiRes.ok) {
          res.status(502).json({
            ok: false,
            error: `Email provider rejected the delivery request. Please email ${toEmail} directly.`,
          });
          return;
        }

        res.json({ ok: true });
        return;
      } catch {
        res.status(502).json({
          ok: false,
          error: `Unable to reach the email delivery service. Please email ${toEmail} directly.`,
        });
        return;
      }
    }

    if (formspreeUrl) {
      try {
        const fsRes = await fetch(formspreeUrl, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: sanitizeHeaderValue(fullName),
            email: sanitizeHeaderValue(email),
            subject: sanitizeHeaderValue(subject),
            message,
          }),
        });

        if (!fsRes.ok) {
          res.status(502).json({
            ok: false,
            error: `Form relay could not deliver your message. Please email ${toEmail} directly.`,
          });
          return;
        }

        res.json({ ok: true });
        return;
      } catch {
        res.status(502).json({
          ok: false,
          error: `Unable to reach the email relay service. Please email ${toEmail} directly.`,
        });
        return;
      }
    }

    // Honest non-fake response when email secrets aren't configured yet
    res.status(503).json({
      ok: false,
      configured: false,
      error: `Server email delivery is not configured yet (set RESEND_API_KEY or FORMSPREE_ENDPOINT on the server). You can send this message directly to ${toEmail}.`,
    });
  });

  if (IS_PROD) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ ok: false, error: 'Endpoint not found.' });
        return;
      }
      const indexFile = path.resolve(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(500).send('Build output not found.');
      }
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
