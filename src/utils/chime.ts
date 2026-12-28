let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

/**
 * Plays a gentle, refined luxury salon chime (two soft harmonic bell tones)
 * when the visitor interacts with the Hero logo emblem.
 */
export function playLuxuryChime(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const notes = [
      { freq: 587.33, delay: 0, gainPeak: 0.055, decay: 1.4 }, // D5
      { freq: 880.0, delay: 0.075, gainPeak: 0.042, decay: 1.65 }, // A5
      { freq: 1174.66, delay: 0.16, gainPeak: 0.022, decay: 1.9 }, // D6 shimmer
    ];

    for (const note of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, now + note.delay);

      gain.gain.setValueAtTime(0.0001, now + note.delay);
      gain.gain.linearRampToValueAtTime(note.gainPeak, now + note.delay + 0.028);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + note.delay + note.decay);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + note.delay);
      osc.stop(now + note.delay + note.decay + 0.05);
    }
  } catch {
    // Audio playback silently ignored if blocked by browser policy
  }
}
