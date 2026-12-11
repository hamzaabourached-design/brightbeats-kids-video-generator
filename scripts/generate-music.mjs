import {mkdir, writeFile} from 'node:fs/promises';
import {join} from 'node:path';

const sampleRate = 44100;
const durationSeconds = 30;
const output = join(process.cwd(), 'public', 'audio', 'brightbeats-bed.wav');
const totalSamples = sampleRate * durationSeconds;
const data = Buffer.alloc(totalSamples * 4);
const bpm = 100;
const beatSeconds = 60 / bpm;
const barSeconds = beatSeconds * 4;
const chords = [
  [261.63, 329.63, 392.0],
  [220.0, 261.63, 329.63],
  [174.61, 220.0, 261.63],
  [196.0, 246.94, 293.66],
];
const melody = [523.25, 392, 440, 392, 329.63, 392, 523.25, 392];

for (let i = 0; i < totalSamples; i++) {
  const time = i / sampleRate;
  const bar = Math.floor(time / barSeconds) % chords.length;
  const beatPosition = (time % beatSeconds) / beatSeconds;
  const chordPosition = (time % barSeconds) / barSeconds;
  const chord = chords[bar];
  const pad = chord.reduce((sum, frequency) => sum + Math.sin(2 * Math.PI * frequency * time), 0) / 3;
  const noteIndex = Math.floor((time % barSeconds) / (beatSeconds / 2)) % melody.length;
  const noteAge = (time % (beatSeconds / 2)) / (beatSeconds / 2);
  const pluck = Math.sin(2 * Math.PI * melody[noteIndex] * time) * Math.exp(-5 * noteAge);
  const kickPhase = time % beatSeconds;
  const kick = kickPhase < 0.18
    ? Math.sin(2 * Math.PI * (90 - 45 * kickPhase / 0.18) * kickPhase) * (1 - kickPhase / 0.18)
    : 0;
  const fadeIn = Math.min(1, time / 1.2);
  const fadeOut = Math.min(1, (durationSeconds - time) / 1.5);
  const envelope = Math.max(0, fadeIn * fadeOut);
  const stereoPan = Math.sin(2 * Math.PI * chordPosition) * 0.025;
  const base = (pad * 0.10 + pluck * 0.10 + kick * 0.07) * envelope;
  const left = Math.max(-1, Math.min(1, base * (0.97 - stereoPan)));
  const right = Math.max(-1, Math.min(1, base * (0.97 + stereoPan)));
  data.writeInt16LE(Math.round(left * 32767), i * 4);
  data.writeInt16LE(Math.round(right * 32767), i * 4 + 2);
}

const header = Buffer.alloc(44);
header.write('RIFF', 0);
header.writeUInt32LE(36 + data.length, 4);
header.write('WAVE', 8);
header.write('fmt ', 12);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20);
header.writeUInt16LE(2, 22);
header.writeUInt32LE(sampleRate, 24);
header.writeUInt32LE(sampleRate * 4, 28);
header.writeUInt16LE(4, 32);
header.writeUInt16LE(16, 34);
header.write('data', 36);
header.writeUInt32LE(data.length, 40);

await mkdir(join(process.cwd(), 'public', 'audio'), {recursive: true});
await writeFile(output, Buffer.concat([header, data]));
console.log(`Created original 30-second background music: ${output}`);
