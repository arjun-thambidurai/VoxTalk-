import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AUTO_DEMO_SCRIPT,
  DEMO_GREETING,
  getDemoReply,
  playCallChime,
} from './demoAgent';
import { ElevenLabsTtsPlayer, fetchTtsStatus } from './elevenLabsTts';

const BASE_BARS = [10, 20, 30, 18, 26, 12, 22];

const INTERRUPT_CUE_RE =
  /\b(wait|stop|hold|excuse|sorry|actually|hey|listen|pause|no|yes|cancel|book|reschedule|move|i|can|could|would|what|when|where|how|who|why)\b/i;

function normalizeWords(text) {
  return (text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1);
}

function isLikelyEcho(candidate, spoken) {
  const spokenNorm = (spoken || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const candNorm = (candidate || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!candNorm || !spokenNorm) return false;
  if (candNorm.length >= 4 && spokenNorm.includes(candNorm)) return true;

  const candWords = normalizeWords(candNorm);
  if (candWords.length === 0) return false;
  const spokenSet = new Set(normalizeWords(spokenNorm));
  let matched = 0;
  for (const w of candWords) {
    if (spokenSet.has(w)) matched += 1;
  }
  return matched / candWords.length >= 0.6;
}

const MALE_VOICE_RE =
  /(\bmale\b|\bman\b|daniel|alex|fred|david|mark|george|ryan|guy|eric|liam|christopher|arthur|aaron|albert|bruce|junior|ralph|reed|rocko|eddy|grandpa|oliver|thomas|lee|rishi|bad news|good news|bahh|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox)/i;

const FEMALE_PRIORITY_PATTERNS = [
  /google uk english female/i,
  /\bsamantha\b/i,
  /microsoft\s+(aria|jenny|zira|libby|sonia|natasha|clara)/i,
  /google us english/i,
  /\b(ava|karen|moira|tessa|victoria|serena|stephanie|susan|allison|fiona|kate|kathy|flo|shelley)\b/i,
  /\bfemale\b/i,
];

function pickNaturalVoice() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const isEnUsGb = (v) => /en[-_](US|GB)/i.test(v.lang);
  const isEn = (v) => /^en/i.test(v.lang);
  const notMale = (v) => !MALE_VOICE_RE.test(v.name);

  for (const pattern of FEMALE_PRIORITY_PATTERNS) {
    const match =
      voices.find((v) => isEnUsGb(v) && notMale(v) && pattern.test(v.name)) ||
      voices.find((v) => isEn(v) && notMale(v) && pattern.test(v.name));
    if (match) return match;
  }

  return (
    voices.find((v) => isEnUsGb(v) && notMale(v)) ||
    voices.find((v) => isEn(v) && notMale(v)) ||
    voices.find((v) => isEnUsGb(v)) ||
    voices.find((v) => isEn(v)) ||
    voices[0]
  );
}

function waitForVoices(timeoutMs = 250) {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    return Promise.resolve();
  }
  if (window.speechSynthesis.getVoices().length > 0) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      window.speechSynthesis.removeEventListener?.('voiceschanged', finish);
      resolve();
    };
    window.speechSynthesis.addEventListener?.('voiceschanged', finish);
    setTimeout(finish, timeoutMs);
  });
}

export function useVoiceAgent({ barsRef }) {
  const [active, setActive] = useState(false);
  const [elevenlabsAvailable, setElevenlabsAvailable] = useState(false);
  const [aiChatAvailable, setAiChatAvailable] = useState(false);
  const [status, setStatus] = useState('idle'); // 'idle' | 'connecting' | 'thinking' | 'listening' | 'speaking'
  const [micState, setMicState] = useState('idle'); // 'idle' | 'active' | 'denied' | 'unavailable'
  const [muted, setMuted] = useState(false);
  const [messages, setMessages] = useState([]);
  const [interimText, setInterimText] = useState('');
  const [notice, setNotice] = useState('');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [autoDemoRunning, setAutoDemoRunning] = useState(false);

  const micStreamRef = useRef(null);
  const micCtxRef = useRef(null);
  const micAnalyserRef = useRef(null);
  const micFreqRef = useRef(null);
  const barRafRef = useRef(0);
  const barValuesRef = useRef(BASE_BARS.slice());

  const recognitionRef = useRef(null);
  const ttsPlayerRef = useRef(null);
  const elevenlabsRef = useRef(false);
  const aiChatRef = useRef(false);
  const statusLoadedRef = useRef(false);
  const messagesRef = useRef([]);
  const chatAbortRef = useRef(null);
  const turnSeqRef = useRef(0);
  const speechSeqRef = useRef(0);
  const ignoreMicUntilRef = useRef(0);
  const demoStateRef = useRef({});
  const autoTimersRef = useRef([]);
  const mutedRef = useRef(false);
  const activeRef = useRef(false);
  const speakingRef = useRef(false);
  const currentSpokenTextRef = useRef('');
  const lastSpokenTextRef = useRef('');

  mutedRef.current = muted;
  activeRef.current = active;
  elevenlabsRef.current = elevenlabsAvailable;
  aiChatRef.current = aiChatAvailable;
  messagesRef.current = messages;

  // Preload browser speechSynthesis voices so female voice is ready on first tap
  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return undefined;
    window.speechSynthesis.getVoices();
    const onVoices = () => window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', onVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', onVoices);
    };
  }, []);

  // Check server-side ElevenLabs & Groq configuration on mount
  useEffect(() => {
    fetchTtsStatus().then((info) => {
      statusLoadedRef.current = true;
      const hasEleven = Boolean(info?.configured);
      const hasChat = Boolean(info?.chatConfigured);
      setElevenlabsAvailable(hasEleven);
      elevenlabsRef.current = hasEleven;
      setAiChatAvailable(hasChat);
      aiChatRef.current = hasChat;
    });
  }, []);

  // Call duration timer
  useEffect(() => {
    if (!active) {
      setElapsedSeconds(0);
      return undefined;
    }
    const id = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [active]);

  const clearAutoTimers = useCallback(() => {
    autoTimersRef.current.forEach(clearTimeout);
    autoTimersRef.current = [];
    setAutoDemoRunning(false);
  }, []);

  const cancelSpeech = useCallback(() => {
    speechSeqRef.current += 1;
    if (chatAbortRef.current) {
      chatAbortRef.current.abort();
      chatAbortRef.current = null;
    }
    ttsPlayerRef.current?.cancel();
    try {
      window.speechSynthesis?.cancel();
    } catch {
      // Ignore synthesis cancel errors
    }
    speakingRef.current = false;
    currentSpokenTextRef.current = '';
  }, []);

  const stopRecognition = useCallback(() => {
    const rec = recognitionRef.current;
    if (rec) {
      recognitionRef.current = null;
      try {
        rec.onresult = null;
        rec.onend = null;
        rec.onerror = null;
        rec.stop();
      } catch {
        // Ignore stop errors
      }
    }
    setInterimText('');
  }, []);

  const stopMic = useCallback(() => {
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((track) => track.stop());
      micStreamRef.current = null;
    }
    if (micCtxRef.current) {
      micCtxRef.current.close().catch(() => {});
      micCtxRef.current = null;
    }
    micAnalyserRef.current = null;
    micFreqRef.current = null;
  }, []);

  const stopWaveformLoop = useCallback(() => {
    if (barRafRef.current) {
      cancelAnimationFrame(barRafRef.current);
      barRafRef.current = 0;
    }
  }, []);

  const startWaveformLoop = useCallback(() => {
    stopWaveformLoop();
    const tick = (now) => {
      const bars = barsRef?.current || [];
      let levels = null;

      // Priority 1: Real ElevenLabs playback audio FFT bands
      if (ttsPlayerRef.current && speakingRef.current) {
        levels = ttsPlayerRef.current.getLevelBands(7);
      }

      // Priority 2: Real user microphone FFT bands
      if (!levels && micAnalyserRef.current && micFreqRef.current) {
        const analyser = micAnalyserRef.current;
        const data = micFreqRef.current;
        analyser.getByteFrequencyData(data);
        levels = new Array(7);
        const startBin = 1;
        const binsPerBand = Math.max(1, Math.floor((Math.min(data.length, 44) - startBin) / 7));
        for (let i = 0; i < 7; i++) {
          let sum = 0;
          for (let j = 0; j < binsPerBand; j++) {
            sum += data[startBin + i * binsPerBand + j] || 0;
          }
          levels[i] = Math.min(1, sum / (binsPerBand * 165));
        }
      }

      for (let i = 0; i < 7; i++) {
        let target;
        if (levels) {
          const energy = levels[i] || 0;
          const gentleIdle = speakingRef.current
            ? 10 + Math.abs(Math.sin(now * 0.011 + i * 0.9)) * 18
            : 8 + Math.sin(now * 0.004 + i * 1.1) * 2.5;
          target = Math.max(gentleIdle, 8 + energy * 30);
        } else if (speakingRef.current) {
          target = 10 + Math.abs(Math.sin(now * 0.012 + i * 1.15)) * 22;
        } else {
          target = 8 + Math.abs(Math.sin(now * 0.0045 + i * 0.85)) * (BASE_BARS[i] * 0.55);
        }

        const prev = barValuesRef.current[i];
        const smoothing = target > prev ? 0.42 : 0.16;
        const next = prev + (target - prev) * smoothing;
        barValuesRef.current[i] = next;

        const el = bars[i];
        if (el) {
          el.style.height = `${next.toFixed(1)}px`;
        }
      }

      if (activeRef.current) {
        barRafRef.current = requestAnimationFrame(tick);
      }
    };
    barRafRef.current = requestAnimationFrame(tick);
  }, [barsRef, stopWaveformLoop]);

  const acquireMic = useCallback(async () => {
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setMicState('unavailable');
      return null;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      micStreamRef.current = stream;

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.65;
      source.connect(analyser);

      micCtxRef.current = ctx;
      micAnalyserRef.current = analyser;
      micFreqRef.current = new Uint8Array(analyser.frequencyBinCount);
      setMicState('active');
      return stream;
    } catch (err) {
      const name = err?.name || '';
      setMicState(
        name === 'NotAllowedError' || name === 'PermissionDeniedError' ? 'denied' : 'unavailable'
      );
      return null;
    }
  }, []);

  const appendMessage = useCallback((role, text) => {
    const clean = (text || '').trim();
    if (!clean) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role,
        text: clean,
      },
    ]);
  }, []);

  const speakWithBrowserFallback = useCallback(async (text, mySeq) => {
    if (
      mySeq !== speechSeqRef.current ||
      mutedRef.current ||
      typeof window === 'undefined' ||
      !window.speechSynthesis
    ) {
      if (mySeq === speechSeqRef.current) {
        speakingRef.current = false;
        if (activeRef.current) setStatus('listening');
      }
      return;
    }

    try {
      await waitForVoices(250);
      if (mySeq !== speechSeqRef.current || mutedRef.current) return;

      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      const voice = pickNaturalVoice();
      if (voice) utter.voice = voice;
      utter.rate = 1.03;
      utter.pitch = 1.02;

      utter.onstart = () => {
        if (mySeq !== speechSeqRef.current) return;
        speakingRef.current = true;
        currentSpokenTextRef.current = text;
        lastSpokenTextRef.current = text;
        if (activeRef.current) setStatus('speaking');
      };
      utter.onend = () => {
        if (mySeq !== speechSeqRef.current) return;
        speakingRef.current = false;
        currentSpokenTextRef.current = '';
        ignoreMicUntilRef.current = Date.now() + 250;
        if (activeRef.current) setStatus('listening');
      };
      utter.onerror = () => {
        if (mySeq !== speechSeqRef.current) return;
        speakingRef.current = false;
        currentSpokenTextRef.current = '';
        if (activeRef.current) setStatus('listening');
      };

      speakingRef.current = true;
      currentSpokenTextRef.current = text;
      lastSpokenTextRef.current = text;
      setStatus('speaking');
      window.speechSynthesis.speak(utter);
    } catch {
      if (mySeq === speechSeqRef.current) {
        speakingRef.current = false;
        if (activeRef.current) setStatus('listening');
      }
    }
  }, []);

  const speakText = useCallback(
    (text) => {
      cancelSpeech();
      const mySeq = speechSeqRef.current;

      if (mutedRef.current) {
        speakingRef.current = false;
        if (activeRef.current) setStatus('listening');
        return;
      }

      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        speakingRef.current = false;
        if (activeRef.current) setStatus('listening');
        return;
      }

      // Strictly use ElevenLabs when configured — never layer browser speech on top
      if (elevenlabsRef.current) {
        // Ensure browser speechSynthesis queue is completely silent
        try {
          window.speechSynthesis?.cancel();
        } catch {
          // Ignore
        }
        if (!ttsPlayerRef.current) {
          ttsPlayerRef.current = new ElevenLabsTtsPlayer();
        }
        speakingRef.current = true;
        currentSpokenTextRef.current = text;
        lastSpokenTextRef.current = text;
        setStatus('speaking');
        setInterimText('');

        ttsPlayerRef.current
          .speak(text, {
            onStart: () => {
              if (mySeq !== speechSeqRef.current) return;
              speakingRef.current = true;
              currentSpokenTextRef.current = text;
              lastSpokenTextRef.current = text;
              if (activeRef.current) setStatus('speaking');
            },
            onEnd: () => {
              if (mySeq !== speechSeqRef.current) return;
              speakingRef.current = false;
              currentSpokenTextRef.current = '';
              // Short tail guard checked with echo-matching so real user barge-in still passes through
              ignoreMicUntilRef.current = Date.now() + 350;
              if (activeRef.current) setStatus('listening');
            },
          })
          .then((result) => {
            if (mySeq !== speechSeqRef.current || result.ok || result.aborted || !activeRef.current) {
              return;
            }
            if (result.code === 'ELEVENLABS_QUOTA') {
              elevenlabsRef.current = false;
              setElevenlabsAvailable(false);
              setNotice('ElevenLabs credits reached — switched to browser voice.');
              speakWithBrowserFallback(text, mySeq);
            } else if (result.code === 'ELEVENLABS_UNAUTHORIZED') {
              elevenlabsRef.current = false;
              setElevenlabsAvailable(false);
              setNotice('Check ELEVENLABS_API_KEY in .env — switched to browser voice.');
              speakWithBrowserFallback(text, mySeq);
            } else {
              speakingRef.current = false;
              setStatus('listening');
              setNotice(result.error || 'Could not play ElevenLabs audio.');
            }
          });
        return;
      }

      speakWithBrowserFallback(text, mySeq);
    },
    [cancelSpeech, speakWithBrowserFallback]
  );

  const handleUserTurn = useCallback(
    async (rawText) => {
      const clean = (rawText || '').trim();
      if (!clean) return;
      clearAutoTimers();
      cancelSpeech();
      turnSeqRef.current += 1;
      const myTurn = turnSeqRef.current;

      const userMsg = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role: 'user',
        text: clean,
      };
      const nextHistory = [...messagesRef.current, userMsg];
      messagesRef.current = nextHistory;
      setMessages(nextHistory);
      setInterimText('');

      if (aiChatRef.current) {
        setStatus('thinking');
        const controller = new AbortController();
        chatAbortRef.current = controller;

        try {
          const res = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
            }),
            signal: controller.signal,
          });
          const data = await res.json().catch(() => ({}));
          if (myTurn !== turnSeqRef.current || !activeRef.current) return;
          if (res.ok && data?.reply) {
            appendMessage('assistant', data.reply);
            speakText(data.reply);
            return;
          }
          if (data?.code === 'GROQ_UNAUTHORIZED') {
            aiChatRef.current = false;
            setAiChatAvailable(false);
            setNotice('Check GROQ_API_KEY in .env — using fallback replies.');
          } else if (data?.code === 'GROQ_RATE_LIMIT') {
            setNotice('AI rate limit hit briefly — using quick fallback reply.');
          }
        } catch (err) {
          if (err?.name === 'AbortError' || myTurn !== turnSeqRef.current || !activeRef.current) {
            return;
          }
        } finally {
          if (chatAbortRef.current === controller) {
            chatAbortRef.current = null;
          }
        }
      }

      if (myTurn !== turnSeqRef.current || !activeRef.current) return;
      const { text, state } = getDemoReply(clean, demoStateRef.current);
      demoStateRef.current = state;

      const t = setTimeout(() => {
        if (myTurn !== turnSeqRef.current || !activeRef.current) return;
        appendMessage('assistant', text);
        speakText(text);
      }, 300);
      autoTimersRef.current.push(t);
    },
    [appendMessage, cancelSpeech, clearAutoTimers, speakText]
  );

  const startRecognition = useCallback(() => {
    const SpeechRec =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SpeechRec || recognitionRef.current) return;

    try {
      const rec = new SpeechRec();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-US';

      rec.onresult = (event) => {
        if (!activeRef.current) return;
        let interim = '';
        let finalText = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          const chunk = result[0]?.transcript || '';
          if (result.isFinal) {
            finalText += chunk;
          } else {
            interim += chunk;
          }
        }
        const combined = (finalText || interim).trim();
        if (!combined) return;

        // Live barge-in: allow the user to interrupt Jessie Park mid-sentence
        // while still filtering out speaker echo of what she just said.
        const isInSpeechOrTail =
          speakingRef.current || Date.now() < ignoreMicUntilRef.current;
        if (isInSpeechOrTail) {
          const reference = currentSpokenTextRef.current || lastSpokenTextRef.current;
          if (isLikelyEcho(combined, reference)) {
            return;
          }
          const words = normalizeWords(combined);
          const shouldInterrupt =
            Boolean(finalText.trim()) ||
            words.length >= 2 ||
            INTERRUPT_CUE_RE.test(combined);
          if (!shouldInterrupt) {
            return;
          }
          cancelSpeech();
          ignoreMicUntilRef.current = 0;
          setStatus('listening');
        }

        setInterimText(interim);
        if (finalText.trim()) {
          handleUserTurn(finalText.trim());
        }
      };

      rec.onerror = (e) => {
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
          stopRecognition();
        }
      };

      rec.onend = () => {
        recognitionRef.current = null;
        if (activeRef.current) {
          setTimeout(() => {
            if (activeRef.current && !recognitionRef.current) {
              startRecognition();
            }
          }, 300);
        }
      };

      recognitionRef.current = rec;
      rec.start();
    } catch {
      recognitionRef.current = null;
    }
  }, [cancelSpeech, handleUserTurn, stopRecognition]);

  const start = useCallback(async () => {
    setActive(true);
    activeRef.current = true;
    setNotice('');
    setStatus(statusLoadedRef.current && !mutedRef.current ? 'speaking' : 'connecting');
    demoStateRef.current = {};
    const greetingMsg = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      role: 'assistant',
      text: DEMO_GREETING,
    };
    messagesRef.current = [greetingMsg];
    setMessages([greetingMsg]);
    if (!mutedRef.current) playCallChime('connect');

    // Start reactive waveform immediately on the first frame
    startWaveformLoop();

    // Request mic permission immediately in parallel
    const micPromise = acquireMic();

    // If status was already loaded on mount, speak immediately; otherwise wait for status check
    const statusPromise = statusLoadedRef.current ? null : fetchTtsStatus();
    if (statusPromise) {
      const info = await statusPromise;
      if (!activeRef.current) {
        micPromise.then(() => stopMic());
        return;
      }
      statusLoadedRef.current = true;
      const hasEleven = Boolean(info?.configured);
      const hasChat = Boolean(info?.chatConfigured);
      setElevenlabsAvailable(hasEleven);
      elevenlabsRef.current = hasEleven;
      setAiChatAvailable(hasChat);
      aiChatRef.current = hasChat;
    }

    speakText(DEMO_GREETING);

    if (!elevenlabsRef.current) {
      setNotice('Add ELEVENLABS_API_KEY to .env for ElevenLabs voice — using browser voice.');
    }

    micPromise.then((stream) => {
      if (!activeRef.current) {
        stopMic();
        return;
      }
      if (stream) {
        startRecognition();
      } else {
        setNotice((prev) => prev || 'Microphone unavailable — use quick prompts or type below.');
      }
    });
  }, [acquireMic, speakText, startRecognition, startWaveformLoop, stopMic]);

  const stop = useCallback(() => {
    if (activeRef.current && !mutedRef.current) {
      playCallChime('end');
    }
    activeRef.current = false;
    setActive(false);
    setStatus('idle');
    setNotice('');
    setInterimText('');
    clearAutoTimers();
    cancelSpeech();
    stopRecognition();
    stopWaveformLoop();
    stopMic();
    setMicState('idle');
  }, [cancelSpeech, clearAutoTimers, stopMic, stopRecognition, stopWaveformLoop]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (next) {
        cancelSpeech();
        if (activeRef.current) setStatus('listening');
      }
      return next;
    });
  }, [cancelSpeech]);

  const sendUserMessage = useCallback(
    (text) => {
      handleUserTurn(text);
    },
    [handleUserTurn]
  );

  const startAutoDemo = useCallback(() => {
    if (!activeRef.current) return;
    clearAutoTimers();
    cancelSpeech();
    setNotice('Playing 4-turn CallAnswerDesk call preview.');
    setMessages([]);
    demoStateRef.current = {};
    setAutoDemoRunning(true);

    let elapsed = 350;
    AUTO_DEMO_SCRIPT.forEach((step, idx) => {
      const id = setTimeout(() => {
        if (!activeRef.current) return;
        appendMessage(step.role, step.text);
        if (step.role === 'assistant') {
          speakText(step.text);
        }
        if (idx === AUTO_DEMO_SCRIPT.length - 1) {
          setAutoDemoRunning(false);
        }
      }, elapsed);
      autoTimersRef.current.push(id);
      elapsed += step.delayMs;
    });
  }, [appendMessage, cancelSpeech, clearAutoTimers, speakText]);

  useEffect(() => {
    return () => {
      activeRef.current = false;
      clearAutoTimers();
      cancelSpeech();
      stopRecognition();
      stopWaveformLoop();
      stopMic();
      ttsPlayerRef.current?.destroy();
      ttsPlayerRef.current = null;
    };
  }, [cancelSpeech, clearAutoTimers, stopMic, stopRecognition, stopWaveformLoop]);

  return {
    active,
    elevenlabsAvailable,
    aiChatAvailable,
    status,
    micState,
    muted,
    messages,
    interimText,
    notice,
    elapsedSeconds,
    autoDemoRunning,
    start,
    stop,
    toggleMute,
    sendUserMessage,
    startAutoDemo,
  };
}
