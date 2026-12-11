import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {generateMusic} from './music-lib.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const envPath = join(root, '.env');
try {
  const lines = (await readFile(envPath, 'utf8')).split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, '$2');
  }
} catch {
  // Environment variables may be provided by the shell instead.
}

const apiKey = process.env.ELEVENLABS_API_KEY;
const voiceId = process.env.ELEVENLABS_VOICE_ID;
if (!apiKey || !voiceId) {
  console.error('Set ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID in .env to generate narration.');
  process.exit(1);
}

const narration = 'Hi, BrightBeats friends! Here is today’s sharing puzzle. Who gets the last red apple? Should both friends share, should one friend take it, or should they ask a grown-up? Think about it! The kind answer is: both friends share. Sharing fairly makes everyone smile!';
const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
  method: 'POST',
  headers: {
    'xi-api-key': apiKey,
    'Content-Type': 'application/json',
    Accept: 'audio/mpeg',
  },
  body: JSON.stringify({
    text: narration,
    model_id: 'eleven_multilingual_v2',
    voice_settings: {stability: 0.55, similarity_boost: 0.75, style: 0.2, use_speaker_boost: true},
  }),
});
if (!response.ok) {
  const detail = await response.text();
  throw new Error(`ElevenLabs request failed (${response.status}): ${detail}`);
}
const audioDir = join(root, 'public', 'audio');
await mkdir(audioDir, {recursive: true});
await writeFile(join(audioDir, 'narration.mp3'), Buffer.from(await response.arrayBuffer()));
await generateMusic(root);
console.log('Narration saved locally to public/audio/narration.mp3');
