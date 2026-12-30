export default function handler(_req: any, res: any) {
  const emailConfigured = Boolean(
    process.env.RESEND_API_KEY?.trim() || process.env.FORMSPREE_ENDPOINT?.trim()
  );
  res.status(200).json({ ok: true, emailConfigured });
}