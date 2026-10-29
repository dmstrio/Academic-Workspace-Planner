import { Hono } from 'hono';
import type { Env } from './health';
import type { AuthUser } from '../middleware/auth';

export interface AiEnv extends Env {
  GEMINI_API_KEY?: string;
  GEMINI_MODEL?: string;
}

export const aiRoute = new Hono<{ Bindings: AiEnv; Variables: { user: AuthUser } }>();

aiRoute.post('/ai/chat', async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const message = body.message || '';
  const hasConsentForDocs = Boolean(body.consentAiDocs);
  const apiKey = c.env?.GEMINI_API_KEY;
  const model = c.env?.GEMINI_MODEL || 'gemini-3.5-flash-lite';

  // Strict privacy control: Reject file attachment analysis unless user explicitly opted in
  if (body.hasPrivateDocuments && !hasConsentForDocs) {
    return c.json(
      {
        error: 'PRIVACY_CONSENT_REQUIRED',
        reply:
          'Persetujuan privasi diperlukan sebelum mengirimkan isi dokumen akademik pribadi ke Gemini Free Tier.',
      },
      403
    );
  }

  // If no Gemini API key is configured (local dev mode / Rp0 offline)
  if (!apiKey) {
    let simulatedReply =
      'Halo! Aulia AI saat ini berjalan dalam Mode Lokal Bebas Biaya (Rp0). ';
    const lower = message.toLowerCase();

    if (lower.includes('tugas') || lower.includes('deadline')) {
      simulatedReply +=
        'Saran belajar: Mulailah dari tugas dengan prioritas Tinggi dan deadline terdekat. Luangkan sesi fokus 25 menit untuk memulai draft pertama.';
    } else if (lower.includes('jadwal') || lower.includes('kuliah')) {
      simulatedReply +=
        'Pastikan memeriksa jadwal perkuliahan hari ini di halaman Calendar atau Agenda Dashboard sebelum berangkat kuliah.';
    } else {
      simulatedReply +=
        'Aku siap membantumu menyusun strategi belajar dan merapikan catatan kuliah. Apa yang ingin kamu diskusikan hari ini? ♡';
    }

    return c.json({
      reply: simulatedReply,
      model: `${model} (Simulated Local)`,
      status: 'LOCAL_SIMULATED',
      disclaimer: 'Free Tier candidate. To connect real Gemini, add GEMINI_API_KEY in worker secrets.',
    });
  }

  // Real Gemini Free Tier Request
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    const geminiRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: `You are Aulia AI, a friendly pastel academic assistant. Language: Indonesian. User query: ${message}` }],
          },
        ],
        generationConfig: {
          maxOutputTokens: 600,
          temperature: 0.7,
        },
      }),
    });

    if (geminiRes.status === 429) {
      // Fail-closed with rate-limit status, strictly no paid fallback
      return c.json(
        {
          error: 'RATE_LIMITED',
          reply: 'Batas kuota Gemini Free Tier harian/menit tercapai. Mohon tunggu beberapa saat.',
          status: 'RATE-LIMITED',
        },
        429
      );
    }

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      return c.json(
        {
          error: 'GEMINI_API_ERROR',
          reply: 'Terjadi kendala saat menghubungi layanan Gemini Free Tier.',
          detail: errText.slice(0, 200),
        },
        502
      );
    }

    const data = (await geminiRes.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const replyText =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      'Maaf, tidak ada respons yang dihasilkan.';

    return c.json({
      reply: replyText,
      model,
      status: 'CONNECTED',
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return c.json(
      {
        error: 'CONNECTION_FAILED',
        reply: 'Gagal terhubung ke jaringan Gemini API. Periksa koneksi internet.',
        detail: errorMsg,
      },
      500
    );
  }
});
