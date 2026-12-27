// The noises are tiny on-demand mono samples, like WAVs made in Sound Recorder.
// No autostart, no loops. A fresh click cuts off the previous preview.
export const sounds = [
  "step",
  "point",
  "jacket",
  "turn",
  "E5",
  "A5",
  "B5",
  "room",
  "amp",
  "furnace",
  "doors",
  "fare",
  "scooter",
  "dial",
  "fair",
  "grill",
  "bike",
  "echo",
  "square",
  "late",
] as const;
export type Sound = (typeof sounds)[number];
const rate = 22050;
const tau = Math.PI * 2;

export function makeSample(key: Sound) {
  const take = new Float32Array(Math.ceil(rate * 1.42));
  function hit(start: number, length: number, sample: (t: number) => number) {
    const base = Math.round(start * rate);
    for (let i = 0; i < length * rate && base + i < take.length; i++) {
      const t = i / rate;
      take[base + i] += sample(t) * Math.min(1, t * 450, (length - t) * 80);
    }
  }
  let seed = 187;
  function grit() {
    seed = (seed * 16807) % 2147483647;
    return seed / 1073741824 - 1;
  }
  function bell(start: number, f: number, length = 0.3) {
    hit(
      start,
      length,
      (t) => (Math.sin(tau * f * t) + 0.25 * Math.sin(tau * 2.01 * f * t)) * Math.exp(-8 * t) * 0.48,
    );
  }
  function kick(start: number) {
    hit(start, 0.24, (t) => Math.cos(tau * (52 * t + 1.8 * (1 - Math.exp(-44 * t)))) * Math.exp(-14 * t) * 0.7);
  }
  function clap(start: number) {
    for (const n of [0, 0.014, 0.031]) hit(start + n, 0.105, (t) => grit() * Math.exp(-39 * t) * 0.36);
  }
  function guitar(base: number) {
    hit(0, 0.84, (t) => {
      const strings =
        Math.sin(tau * base * t) + 0.85 * Math.sin(tau * base * 1.5 * t) + 0.5 * Math.sin(tau * base * 2.005 * t);
      return Math.tanh(strings * 2.1) * Math.exp(-4 * t) * 0.42;
    });
  }
  switch (key) {
    case "step":
    case "point":
    case "jacket":
    case "turn":
      bell(0, { step: 440, point: 554.37, jacket: 659.25, turn: 880 }[key]);
      break;
    case "E5":
    case "A5":
    case "B5":
      guitar({ E5: 82.41, A5: 110, B5: 123.47 }[key]);
      break;
    case "room":
      hit(0, 0.8, () => grit() * 0.04);
      hit(0.26, 0.35, (t) => Math.sin(tau * (270 + 28 * t) * t) * 0.12);
      break;
    case "amp":
      hit(0, 1, (t) => Math.exp(-3 * t) * (0.45 * Math.sin(tau * 123.47 * t) + 0.18 * Math.sin(tau * 246.94 * t)));
      break;
    case "furnace":
      clap(0.03);
      hit(
        0.06,
        1.24,
        (t) =>
          0.78 * Math.min(1, 7 * t) *
          (0.2 * Math.sin(tau * 60 * t) +
            0.21 * Math.sin(tau * 120 * t) +
            0.08 * Math.sin(tau * 240 * t) +
            0.04 * grit()),
      );
      break;
    case "doors":
      hit(
        0,
        0.63,
        (t) => grit() * 0.24 * Math.exp(-4 * t) + 0.16 * Math.sin(tau * (510 - 230 * t) * t) * Math.sin(t * 5),
      );
      kick(0.54);
      break;
    case "fare":
      bell(0, 1650);
      bell(0.08, 1330);
      bell(0.16, 880);
      break;
    case "scooter":
      for (const start of [0, 0.145, 0.22, 0.265]) {
        hit(start, 0.14, (t) => grit() * Math.exp(-24 * t) * 0.26);
        bell(start, 420 + start * 1930);
      }
      // Leave headroom for the four overlapping impacts.
      for (let i = 0; i < take.length; i++) take[i] *= 0.72;
      break;
    case "dial":
      hit(0, 0.25, (t) => grit() * 0.17 * Math.exp(-5 * t));
      bell(0.18, 523);
      bell(0.4, 392);
      break;
    case "fair":
    case "grill":
      [330, 392, 440, 523, 494, 392].forEach((f, i) => bell(0.18 * i, key === "fair" ? f : f * 2 ** (2 / 12), 0.45));
      break;
    case "bike":
      bell(0, 1140, 0.53);
      bell(0.105, 1136, 0.57);
      break;
    case "echo":
      kick(0);
      clap(0.22);
      kick(0.39);
      bell(0.55, 1140);
      bell(0.65, 1136);
      break;
    case "square":
    case "late":
      for (let i = 0; i < 4; i++) {
        const at = 0.32 * i;
        kick(at);
        if (i % 2) clap(at + (key === "late" ? 0.065 : 0));
      }
      break;
  }
  return take;
}

let context: AudioContext | undefined;
let last: { source: AudioBufferSourceNode; gain: GainNode } | undefined;
export function stopSample() {
  if (!last || !context) return;
  const now = context.currentTime;
  last.gain.gain.setTargetAtTime(0, now, 0.003);
  last.source.stop(now + 0.016);
  last = undefined;
}
export function playSample(key: Sound, volume: number) {
  if (volume <= 0) return stopSample();
  playWave(makeSample(key),volume);
}

export function playWave(wave:Float32Array<ArrayBuffer>,volume:number){
  stopSample();
  if (volume <= 0 || !window.AudioContext) return;
  context ??= new AudioContext();
  if (context.state === "suspended") void context.resume();

  const buffer = context.createBuffer(1, wave.length, rate);
  buffer.copyToChannel(wave, 0);
  const gain = context.createGain();
  gain.gain.value = (0.35 * volume) / 100;
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.connect(gain).connect(context.destination);
  source.start();
  last = { source, gain };
}
