function playBeep(frequency, duration) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();

    const start = () => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + duration
      );

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
      osc.onended = () => ctx.close();
    };

    if (ctx.state === "suspended") {
      ctx.resume().then(start).catch(() => ctx.close());
    } else {
      start();
    }
  } catch {
    // Audio not supported or blocked
  }
}

export function playScanSuccessFeedback() {
  if (typeof window === "undefined") return;

  if (navigator.vibrate) {
    navigator.vibrate([80, 40, 80]);
  }

  playBeep(880, 0.12);
}
