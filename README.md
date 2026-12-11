# BrightBeats Kids Video Generator

A Remotion project for making original, 30-second, 1080 × 1920 educational puzzle videos. It automatically creates an original instrumental music bed locally, with optional generated narration saved as a local audio file.

## Requirements

- Node.js 20+
- npm

## Run and render

```bash
npm install
npm start
npm run render
```

The preview and render commands create `public/audio/brightbeats-bed.wav` automatically. The finished video is `out/puzzle.mp4`. The music is synthesized by this project, so you do not need a Pixabay download or music API key.

## Optional voiceover

Narration uses ElevenLabs and needs an account/API key. Copy `.env.example` to `.env`, then fill in your key and chosen voice ID. Keep `.env` private; it is ignored by Git.

```bash
cp .env.example .env
# Edit .env and set ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID
npm run voice
npm run render
```

The voice script creates `public/audio/narration.mp3` locally. Rendering automatically includes it when present; without it, the video renders with original background music only. Do not commit generated audio or API credentials.

## Build

```bash
npm run build
```

## Customize

Edit the composition defaults in `src/Video.tsx` (title, question, choices, answer index, and lesson). Update the narration text in `scripts/generate-voice.mjs` to match each episode before generating its voiceover.

## Child-safety and rights

Use original, age-appropriate scripts and assets. Confirm that any generated voice and third-party material are licensed for your intended use. The instrumental bed is synthesized locally by this project.
