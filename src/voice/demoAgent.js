export const DEMO_QUICK_PROMPTS = [
  'Book a cleaning',
  'What are your prices?',
  'After-hours calls',
  'Transfer to a human',
  'Do you speak Spanish?',
];

export const DEMO_GREETING =
  "Hey, thank you for calling! I'm Jessie Park, your CallAnswerDesk agent, and I can help you with booking an appointment or any other queries related to your appointment.";

export const AUTO_DEMO_SCRIPT = [
  {
    role: 'user',
    text: 'Hi, do you have anything open for an appointment this week?',
    delayMs: 2400,
  },
  {
    role: 'assistant',
    text: 'We do! I have Thursday at 3:40 PM or Friday at 9:00 AM open. Which works better for you?',
    delayMs: 2800,
  },
  {
    role: 'user',
    text: 'Thursday at 3:40 sounds great.',
    delayMs: 2200,
  },
  {
    role: 'assistant',
    text: "You're all set for Thursday at 3:40 PM. I've added it to the calendar and sent a confirmation text with a reminder.",
    delayMs: 2800,
  },
];

function formatRefusalQuestion(raw) {
  return (raw || '')
    .trim()
    .replace(/[?.!]+$/g, '')
    .replace(/\s+/g, ' ');
}

/**
 * Generates appointment-only replies for Jessie Park (fallback when Groq is unavailable).
 * Refuses unrelated questions using the requested phrasing.
 */
export function getDemoReply(userText, state = {}) {
  const cleanOriginal = formatRefusalQuestion(userText);
  const q = cleanOriginal.toLowerCase();
  const nextState = { ...state };

  if (nextState.awaitingSlotConfirm) {
    const isNegated =
      /\b(busy|full|occupied|can't|cannot|can not|not|no|won't|don't|unable|unavailable|booked|conflict|avoid|skip|doesn't)\b/i.test(
        q
      );
    if (isNegated) {
      if (/morning|9:?00/i.test(q)) {
        return {
          text: 'No problem — mornings are off the table. Would an afternoon slot work better, like Thursday at 3:40 PM or Friday at 2:15 PM?',
          state: nextState,
        };
      }
      if (/afternoon|2:?15|3:?40/i.test(q)) {
        return {
          text: 'Got it, no afternoons. How about Friday morning at 9:00 AM?',
          state: nextState,
        };
      }
      if (/\b(time|day|slot|appoint|schedul|open|avail|meet|visit|book|move|later|earlier|next week)\b/i.test(q)) {
        return {
          text: 'No worries at all. What day or time window works best for your appointment?',
          state: nextState,
        };
      }
    }

    if (/(thu|thursday|3:?40|first)/i.test(q)) {
      nextState.awaitingSlotConfirm = false;
      nextState.bookedSlot = 'Thursday at 3:40 PM';
      return {
        text: "Booked! You're confirmed for Thursday at 3:40 PM with Dr. Patel. I've synced it to the calendar and sent a confirmation text. Anything else about your appointment?",
        state: nextState,
      };
    }
    if (/(fri|friday|9:?00|2:?15|second|morning|afternoon)/i.test(q)) {
      const slot = /2:?15|afternoon/.test(q) ? 'Friday at 2:15 PM' : 'Friday at 9:00 AM';
      nextState.awaitingSlotConfirm = false;
      nextState.bookedSlot = slot;
      return {
        text: `All set for ${slot}. Your reminder text is queued and the calendar is updated. Any other questions about your appointment?`,
        state: nextState,
      };
    }
  }

  if (/(book|clean|appoint|schedule|slot|open|available|reschedul|move|cancel|visit|consultation|check.?up|confirm)/i.test(q)) {
    nextState.awaitingSlotConfirm = true;
    if (/cancel/.test(q)) {
      nextState.awaitingSlotConfirm = false;
      return {
        text: 'I can cancel your appointment right away and free up the slot. Would you like a text link to rebook whenever you are ready?',
        state: nextState,
      };
    }
    return {
      text: 'We have openings this week: Thursday at 3:40 PM, Friday at 9:00 AM, or Friday at 2:15 PM. Which suits you best?',
      state: nextState,
    };
  }

  if (/(hour|timing|when are you open|location|address|where|park|parking|duration|how long|bring|prepare|prep|remind|late|policy|doctor|dr\.? patel)/i.test(q)) {
    return {
      text: 'We are open Monday through Friday from 8 AM to 6 PM and Saturday from 9 AM to 2 PM. Appointments last about 45 minutes, reminders go out 24 hours ahead, and rescheduling is free up to 24 hours before your visit.',
      state: nextState,
    };
  }

  if (/(front desk|human|person|reception|transfer|staff|callback|call back)/i.test(q)) {
    return {
      text: "I'd be happy to connect you with the front desk regarding your appointment and pass along a quick note so you don't have to repeat yourself.",
      state: nextState,
    };
  }

  if (/^(hi|hello|hey|good morning|good afternoon|good evening|wait|hold on|excuse me)$/i.test(q)) {
    return {
      text: "Hey! I'm Jessie Park, your CallAnswerDesk agent. How can I help with your appointment today?",
      state: nextState,
    };
  }

  if (/^(thank|thanks|thank you|bye|goodbye|that'?s all|done|okay thanks|ok thanks)$/i.test(q)) {
    return {
      text: "You're welcome! Let me know anytime if you need to book or update an appointment.",
      state: nextState,
    };
  }

  return {
    text: `Sorry, I can't help you with ${cleanOriginal || 'that'}.`,
    state: nextState,
  };
}

/**
 * Plays a gentle two-tone Web Audio chime for call connect/hangup feedback.
 */
export function playCallChime(kind = 'connect') {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const freqs = kind === 'end' ? [523.25, 392.0] : [440.0, 587.33];

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.085);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.085);
      gain.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.085 + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.085 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.085);
      osc.stop(now + idx * 0.085 + 0.24);
    });

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 450);
  } catch {
    // Ignore audio context autoplay errors
  }
}
