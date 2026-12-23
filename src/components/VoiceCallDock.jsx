import { useEffect, useRef, useState } from 'react';
import { DEMO_QUICK_PROMPTS } from '../voice/demoAgent';

function formatTimer(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export function VoiceCallDock({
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
  onToggleMute,
  onSendMessage,
  onStartAutoDemo,
  onEndCall,
}) {
  const [draft, setDraft] = useState('');
  const feedRef = useRef(null);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [messages, interimText]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onEndCall();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onEndCall]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onSendMessage(draft.trim());
    setDraft('');
  };

  const statusText =
    status === 'connecting'
      ? 'Connecting…'
      : status === 'thinking'
        ? 'Thinking…'
        : status === 'speaking'
          ? 'Speaking'
          : micState === 'active'
            ? 'Listening'
            : 'Ready';

  const badgeText =
    elevenlabsAvailable && aiChatAvailable
      ? 'AI · ElevenLabs'
      : elevenlabsAvailable
        ? 'ElevenLabs'
        : aiChatAvailable
          ? 'AI · Browser'
          : 'Browser voice';

  const badgeTitle =
    elevenlabsAvailable && aiChatAvailable
      ? 'Natural replies via Groq AI, voice via ElevenLabs Flash v2.5 (cached)'
      : elevenlabsAvailable
        ? 'Voice via ElevenLabs Flash v2.5 (add GROQ_API_KEY for AI replies)'
        : 'Using browser speech (add ELEVENLABS_API_KEY in .env)';

  return (
    <aside
      className="dt-voice-dock"
      role="dialog"
      aria-label="CallAnswerDesk voice agent session"
      data-framer-name="Voice agent dock"
    >
      <div className="dt-vd-header">
        <div className="dt-vd-status">
          <span
            className={`dt-vd-dot ${
              status === 'speaking'
                ? 'is-speaking'
                : status === 'connecting' || status === 'thinking'
                  ? 'is-connecting'
                  : 'is-live'
            }`}
            aria-hidden="true"
          />
          <span className="dt-vd-status-label">{statusText}</span>
          <span className="dt-vd-timer">{formatTimer(elapsedSeconds)}</span>
        </div>

        <div className="dt-vd-controls">
          <span className="dt-vd-voice-badge" title={badgeTitle}>
            {badgeText}
          </span>

          <button
            type="button"
            className="dt-vd-icon-btn"
            onClick={onStartAutoDemo}
            disabled={autoDemoRunning}
            aria-label="Auto-play demo call"
            title="Auto-play demo call"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M3.5 2.5L11 7L3.5 11.5V2.5Z" fill="currentColor" />
            </svg>
          </button>

          <button
            type="button"
            className="dt-vd-icon-btn"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute agent audio' : 'Mute agent audio'}
            aria-pressed={muted}
            title={muted ? 'Unmute audio' : 'Mute audio'}
          >
            {muted ? (
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M7.5 3.5L4.5 6H2.5V10H4.5L7.5 12.5V3.5Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M10.5 6L14 10M14 6L10.5 10"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M7.5 3.5L4.5 6H2.5V10H4.5L7.5 12.5V3.5Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M10.5 5.5C11.3 6.3 11.3 9.7 10.5 10.5M12.5 3.8C14.2 5.6 14.2 10.4 12.5 12.2"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="dt-vd-end-btn"
            onClick={onEndCall}
            aria-label="End voice call"
            title="End call"
          >
            End
          </button>
        </div>
      </div>

      {notice && (
        <p className="dt-vd-notice" role="status">
          {notice}
        </p>
      )}

      <div ref={feedRef} className="dt-vd-feed" aria-live="polite">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`dt-vd-msg ${msg.role === 'user' ? 'is-user' : 'is-assistant'}`}
          >
            <span className="dt-vd-msg-role">{msg.role === 'user' ? 'You' : 'CallAnswerDesk'}</span>
            <p className="dt-vd-msg-text">{msg.text}</p>
          </div>
        ))}

        {interimText && (
          <div className="dt-vd-msg is-user is-interim">
            <span className="dt-vd-msg-role">You (speaking)</span>
            <p className="dt-vd-msg-text">{interimText}</p>
          </div>
        )}

        {messages.length === 0 && !interimText && (
          <p className="dt-vd-empty">
            Speak into your mic, pick a quick prompt, or press play to preview a call.
          </p>
        )}
      </div>

      <div className="dt-vd-prompts">
        {DEMO_QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            className="dt-vd-chip"
            onClick={() => onSendMessage(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>

      <form className="dt-vd-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="dt-vd-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask CallAnswerDesk anything…"
          aria-label="Send a message to CallAnswerDesk"
        />
        <button type="submit" className="dt-vd-send" disabled={!draft.trim()} aria-label="Send message">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
              d="M7 11.5V2.5M3 6.5L7 2.5L11 6.5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </form>
    </aside>
  );
}
