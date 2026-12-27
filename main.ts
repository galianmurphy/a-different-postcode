// Entry: one ultra-polite rule taped above a shared office
// microwave. It starts as a courteous sign about covers and
// splatter, then escalates with perfect manners to the one
// crime every office kitchen knows: reheated fish. The joke
// is that the politeness never cracks, even at postcode range.
// Writes /output/entry.txt (1-160 characters, one line).
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const courtesy = 'Kindly cover your soup and wipe the splatter you can see';
const escalation = 'and if your fish needs four minutes';
const exile = 'please take it, with our thanks, to a different postcode';

const line = `${courtesy}, ${escalation}, ${exile}.`;

if (line.includes('\n')) throw new Error('must be one line');
if ([...line].length < 1 || [...line].length > 160) {
  throw new Error('outside the 1-160 character gate');
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
