// Batterie de l'intro, fabriquée par le navigateur (aucun fichier son) :
// un coup par bâton, et une cymbale sur le sixième.

const KIT = ['kick', 'snare', 'kick', 'snare', 'flam', 'crash'];

function createNoise(ctx) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 1.6, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  return buffer;
}

function envelope(ctx, out, time, peak, length) {
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(peak, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + length);
  gain.connect(out);
  return gain;
}

function tone(ctx, out, time, { type, from, to, sweep, peak, length }) {
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(from, time);
  osc.frequency.exponentialRampToValueAtTime(to, time + sweep);
  osc.connect(envelope(ctx, out, time, peak, length));
  osc.start(time);
  osc.stop(time + length + 0.05);
}

function hiss(ctx, out, noise, time, { cutoff, peak, length }) {
  const source = ctx.createBufferSource();
  source.buffer = noise;
  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = cutoff;
  source.connect(filter).connect(envelope(ctx, out, time, peak, length));
  source.start(time);
  source.stop(time + length + 0.05);
}

const voices = {
  kick: (ctx, out, noise, t) => tone(ctx, out, t, { type: 'sine', from: 165, to: 42, sweep: 0.14, peak: 1, length: 0.42 }),
  snare: (ctx, out, noise, t, level = 1) => {
    hiss(ctx, out, noise, t, { cutoff: 1500, peak: 0.75 * level, length: 0.2 });
    tone(ctx, out, t, { type: 'triangle', from: 190, to: 120, sweep: 0.08, peak: 0.5 * level, length: 0.12 });
  },
  flam: (ctx, out, noise, t) => {
    voices.snare(ctx, out, noise, t - 0.045, 0.45);
    voices.snare(ctx, out, noise, t);
  },
  crash: (ctx, out, noise, t) => {
    voices.kick(ctx, out, noise, t);
    hiss(ctx, out, noise, t, { cutoff: 6000, peak: 0.5, length: 1.5 });
  },
};

export function createDrums() {
  const AudioCtx = window.AudioContext ?? window.webkitAudioContext;
  let ctx = null;
  let noise = null;
  return {
    /** Joue un coup par temps donné (en secondes). À appeler depuis un clic. */
    play(beats) {
      if (!AudioCtx) return;
      try {
        ctx ??= new AudioCtx();
        noise ??= createNoise(ctx);
        ctx.resume();
        const master = ctx.createGain();
        master.gain.value = 0.8;
        master.connect(ctx.destination);
        const start = ctx.currentTime + 0.06;
        beats.forEach((beat, i) => voices[KIT[i % KIT.length]](ctx, master, noise, start + beat));
      } catch (error) {
        console.error('Batterie indisponible, les bâtons apparaissent sans le son.', error);
      }
    },
  };
}
