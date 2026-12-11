import {existsSync} from 'node:fs';
import {mkdir} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {generateMusic} from './music-lib.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const audioDir = join(root, 'public', 'audio');
await mkdir(audioDir, {recursive: true});
await generateMusic(root);
const voicePath = join(audioDir, 'narration.mp3');
const props = {voiceoverSrc: existsSync(voicePath) ? 'audio/narration.mp3' : ''};
const result = spawnSync('npx', [
  'remotion', 'render', 'PuzzleVideo', 'out/puzzle.mp4', `--props=${JSON.stringify(props)}`,
], {cwd: root, stdio: 'inherit', shell: process.platform === 'win32'});
if (result.error) throw result.error;
process.exit(result.status ?? 1);
