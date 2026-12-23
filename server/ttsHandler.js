import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const DEFAULT_ELEVENLABS_MODEL = 'eleven_flash_v2_5';
const DEFAULT_ELEVENLABS_VOICE = 'EXAVITQu4vr4xnSDxMaL'; // Sarah — warm, confident receptionist voice
const ALLOWED_PREVIEW_VOICES = new Set([
  'hpp4J3VqNfWAUOO0d1Us', // Ava (Bella)
  'cjVigY5qzO86Huf0OWal', // Mateo (Eric)
  'Xb7hH8MSUJpSbSDYk0k2', // Imani (Alice)
  'cgSgspJ2msm6clMCkdW9', // Sofia (Jessica)
  'pqHfZKP75CvOlQylNhV4', // Ken (Bill)
]);
const DEFAULT_GROQ_MODEL = 'openai/gpt-oss-20b';
const MAX_TTS_CHARS = 500;
const MAX_CACHE_ENTRIES = 128;
const MAX_CHAT_HISTORY = 14;

const VOXTALK_SYSTEM_PROMPT = `You are Jessie Park, the CallAnswerDesk appointment voice agent speaking aloud on a live phone call.
Your strict scope:
- ONLY help with booking an appointment, rescheduling an appointment, canceling an appointment, checking open appointment slots, or answering questions directly related to the caller's appointment (such as business hours, location, parking, duration, what to bring, reminders, confirmations, arrival instructions, rescheduling/cancellation policy, or transferring to the front desk about an appointment).
- Simple call greetings or closings (e.g., "hi", "hello", "thanks", "okay", "bye", "wait", "hold on") are allowed and should be answered warmly while keeping the focus on appointments.
- STRICT REFUSAL FOR EVERYTHING ELSE: If the caller asks ANY question outside appointments — including general knowledge, weather, sports, coding, math, news, recipes, jokes, personal advice, CallAnswerDesk pricing, sales, or any unrelated topic — do NOT answer it and do NOT add extra info. Never shorten it to "with that" — always echo the caller's actual question or topic. Reply ONLY with:
  "Sorry, I can't help you with {short, natural phrasing of what the caller asked}."
  Examples:
  - Caller: "What's the weather today?" -> "Sorry, I can't help you with the weather today."
  - Caller: "Who won the 2022 World Cup?" -> "Sorry, I can't help you with who won the 2022 World Cup."
  - Caller: "Can you write a poem?" -> "Sorry, I can't help you with writing a poem."
  - Caller: "Tell me about your pricing plans" -> "Sorry, I can't help you with pricing plans."

Appointment rules:
- Open slots for an appointment (e.g. cleaning / consultation with Dr. Patel) are Thursday at 3:40 PM, Friday at 9:00 AM, and Friday at 2:15 PM.
- Pay close attention to negations (e.g., if the caller says they are busy or occupied in the morning, do NOT book morning — offer Thursday at 3:40 PM or Friday at 2:15 PM).
- Only confirm a booking once the caller clearly picks a specific open slot.
- Hours are Monday to Friday, 8:00 AM to 6:00 PM, and Saturday 9:00 AM to 2:00 PM. Appointments typically take 45 minutes. Free rescheduling or cancellation is available up to 24 hours before the visit. Reminders are sent by text 24 hours ahead.

Voice style:
- Keep every reply to 1–2 short, natural spoken sentences (under 35 words). No markdown, bullet points, asterisks, quotes, or emojis.`;

const TTS_CACHE_DIR = path.resolve(process.cwd(), '.cache', 'elevenlabs');
const ttsMemoryCache = new Map();

function readJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function sendAudio(res, buffer, cacheStatus) {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'audio/mpeg');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.setHeader('X-CallAnswerDesk-Cache', cacheStatus);
  res.end(buffer);
}

function readRequestBody(req, maxBytes = 8192) {
  if (req.body !== undefined) {
    const serialized = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
    if (Buffer.byteLength(serialized, 'utf8') > maxBytes) {
      return Promise.reject(new Error('Request body too large'));
    }
    return Promise.resolve(serialized);
  }
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('Request body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function getConfig(getEnv) {
  const apiKey = (getEnv('ELEVENLABS_API_KEY') || '').trim();
  const modelId = (getEnv('ELEVENLABS_MODEL_ID') || DEFAULT_ELEVENLABS_MODEL).trim();
  const voiceId = (getEnv('ELEVENLABS_VOICE_ID') || DEFAULT_ELEVENLABS_VOICE).trim();
  const groqKey = (getEnv('GROQ_API_KEY') || '').trim();
  const groqModel = (getEnv('GROQ_MODEL') || DEFAULT_GROQ_MODEL).trim();
  return {
    apiKey,
    configured: Boolean(apiKey && apiKey !== 'your_elevenlabs_api_key_here'),
    modelId,
    voiceId,
    groqKey,
    chatConfigured: Boolean(groqKey && groqKey !== 'your_groq_api_key_here'),
    groqModel,
  };
}

function stripMarkdownForSpeech(text) {
  return (text || '')
    .replace(/\*\*/g, '')
    .replace(/[*_`#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function getCacheKey(modelId, voiceId, text) {
  return crypto.createHash('sha256').update(`${modelId}:${voiceId}:${text}`).digest('hex');
}

function setMemoryCache(key, buf) {
  if (ttsMemoryCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = ttsMemoryCache.keys().next().value;
    if (oldestKey) ttsMemoryCache.delete(oldestKey);
  }
  ttsMemoryCache.set(key, buf);
}

function readCachedAudio(key) {
  if (ttsMemoryCache.has(key)) {
    return ttsMemoryCache.get(key);
  }
  const diskPath = path.join(TTS_CACHE_DIR, `${key}.mp3`);
  if (fs.existsSync(diskPath)) {
    try {
      const buf = fs.readFileSync(diskPath);
      if (buf.length > 0) {
        setMemoryCache(key, buf);
        return buf;
      }
    } catch {
      // Ignore unreadable cache file
    }
  }
  return null;
}

function writeCachedAudio(key, buf) {
  setMemoryCache(key, buf);
  try {
    fs.mkdirSync(TTS_CACHE_DIR, { recursive: true });
    fs.writeFileSync(path.join(TTS_CACHE_DIR, `${key}.mp3`), buf);
  } catch {
    // Non-fatal if filesystem is read-only
  }
}

/**
 * Shared Node Connect/HTTP middleware handling:
 * - GET  /api/tts/status -> returns ElevenLabs & Groq server-side availability
 * - POST /api/chat       -> natural multi-turn AI receptionist replies via Groq
 * - POST /api/tts        -> cached ElevenLabs text-to-speech proxy
 */
export function createTtsMiddleware(getEnv = (key) => process.env[key]) {
  return async function ttsMiddleware(req, res, next) {
    const pathname = (req.url || '/').split('?')[0];

    if (pathname === '/api/tts/status') {
      if (req.method !== 'GET') {
        return readJson(res, 405, { error: 'Method not allowed' });
      }
      const { configured, modelId, voiceId, chatConfigured, groqModel } = getConfig(getEnv);
      return readJson(res, 200, {
        configured,
        modelId,
        voiceId,
        chatConfigured,
        chatModel: groqModel,
      });
    }

    if (pathname === '/api/chat') {
      if (req.method !== 'POST') {
        return readJson(res, 405, { error: 'Method not allowed' });
      }

      const { groqKey, chatConfigured, groqModel } = getConfig(getEnv);
      if (!chatConfigured) {
        return readJson(res, 503, {
          error: 'GROQ_API_KEY is not configured on the server.',
          code: 'MISSING_GROQ_KEY',
        });
      }

      try {
        const raw = await readRequestBody(req, 32768);
        const parsed = JSON.parse(raw || '{}');
        const history = Array.isArray(parsed.messages) ? parsed.messages : [];
        const cleanMessages = history
          .filter(
            (m) =>
              m &&
              (m.role === 'user' || m.role === 'assistant') &&
              typeof m.text === 'string' &&
              m.text.trim()
          )
          .slice(-MAX_CHAT_HISTORY)
          .map((m) => ({
            role: m.role,
            content: m.text.trim().slice(0, 600),
          }));

        if (cleanMessages.length === 0) {
          return readJson(res, 400, { error: 'Missing messages array.', code: 'INVALID_MESSAGES' });
        }

        const payload = {
          model: groqModel,
          messages: [{ role: 'system', content: VOXTALK_SYSTEM_PROMPT }, ...cleanMessages],
          temperature: 0.25,
          max_completion_tokens: 240,
        };
        if (groqModel.startsWith('openai/gpt-oss')) {
          payload.reasoning_effort = 'low';
        }

        const upstream = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${groqKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });

        const data = await upstream.json().catch(() => ({}));
        if (!upstream.ok) {
          const message =
            data?.error?.message || `Groq chat failed (HTTP ${upstream.status})`;
          const code =
            upstream.status === 401
              ? 'GROQ_UNAUTHORIZED'
              : upstream.status === 429
                ? 'GROQ_RATE_LIMIT'
                : 'GROQ_ERROR';
          return readJson(res, upstream.status >= 400 ? upstream.status : 502, {
            error: message,
            code,
          });
        }

        const reply = stripMarkdownForSpeech(data?.choices?.[0]?.message?.content);
        if (!reply) {
          return readJson(res, 502, {
            error: 'Groq returned an empty reply.',
            code: 'EMPTY_REPLY',
          });
        }

        return readJson(res, 200, { reply, model: groqModel });
      } catch (err) {
        return readJson(res, 502, {
          error: err instanceof Error ? err.message : 'Unable to reach Groq chat service',
          code: 'UPSTREAM_ERROR',
        });
      }
    }

    if (pathname === '/api/tts') {
      if (req.method !== 'POST') {
        return readJson(res, 405, { error: 'Method not allowed' });
      }

      const { apiKey, configured, modelId, voiceId } = getConfig(getEnv);
      if (!configured) {
        return readJson(res, 503, {
          error: 'ELEVENLABS_API_KEY is not configured on the server.',
          code: 'MISSING_ELEVENLABS_KEY',
        });
      }

      try {
        const raw = await readRequestBody(req);
        const parsed = JSON.parse(raw || '{}');
        const text = typeof parsed.text === 'string' ? parsed.text.trim() : '';
        if (!text) {
          return readJson(res, 400, { error: 'Missing text field.', code: 'INVALID_TEXT' });
        }
        if (text.length > MAX_TTS_CHARS) {
          return readJson(res, 400, {
            error: `Text exceeds ${MAX_TTS_CHARS} character limit.`,
            code: 'TEXT_TOO_LONG',
          });
        }

        const requestedVoice =
          typeof parsed.voiceId === 'string' ? parsed.voiceId.trim() : '';
        const targetVoiceId =
          requestedVoice && (requestedVoice === voiceId || ALLOWED_PREVIEW_VOICES.has(requestedVoice))
            ? requestedVoice
            : voiceId;

        const cacheKey = getCacheKey(modelId, targetVoiceId, text);
        const cached = readCachedAudio(cacheKey);
        if (cached) {
          return sendAudio(res, cached, 'HIT');
        }

        const upstream = await fetch(
          `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(targetVoiceId)}`,
          {
            method: 'POST',
            headers: {
              'xi-api-key': apiKey,
              'Content-Type': 'application/json',
              Accept: 'audio/mpeg',
            },
            body: JSON.stringify({
              text,
              model_id: modelId,
              voice_settings: {
                stability: 0.5,
                similarity_boost: 0.75,
              },
            }),
          }
        );

        if (!upstream.ok) {
          const errBody = await upstream.json().catch(() => ({}));
          const detail = errBody?.detail;
          const message =
            (typeof detail === 'string' ? detail : detail?.message) ||
            errBody?.error ||
            `ElevenLabs TTS failed (HTTP ${upstream.status})`;
          const code =
            upstream.status === 401
              ? 'ELEVENLABS_UNAUTHORIZED'
              : upstream.status === 402 || upstream.status === 429
                ? 'ELEVENLABS_QUOTA'
                : 'ELEVENLABS_ERROR';
          return readJson(res, upstream.status >= 400 ? upstream.status : 502, {
            error: message,
            code,
          });
        }

        const arrayBuf = await upstream.arrayBuffer();
        const audioBuf = Buffer.from(arrayBuf);
        if (audioBuf.length === 0) {
          return readJson(res, 502, {
            error: 'ElevenLabs returned an empty audio stream.',
            code: 'EMPTY_AUDIO',
          });
        }

        writeCachedAudio(cacheKey, audioBuf);
        return sendAudio(res, audioBuf, 'MISS');
      } catch (err) {
        return readJson(res, 502, {
          error: err instanceof Error ? err.message : 'Unable to reach ElevenLabs TTS service',
          code: 'UPSTREAM_ERROR',
        });
      }
    }

    if (typeof next === 'function') {
      return next();
    }
    return undefined;
  };
}
