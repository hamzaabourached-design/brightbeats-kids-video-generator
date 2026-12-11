import {mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {dirname, fileURLToPath} from 'node:url';
import {generateMusic} from './music-lib.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
await mkdir(join(root, 'public', 'audio'), {recursive: true});
await generateMusic(root);
