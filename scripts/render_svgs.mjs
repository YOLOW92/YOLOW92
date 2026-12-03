// Generate all seven animated cards in both themes; standard library only (Node.js or Bun).
// PageSift uses the wide hero layout; the six crates use the compact layout. Content lives in specs.mjs.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { renderCard } from './card.mjs';
import { diagrams } from './diagrams.mjs';
import { pagesift, crates } from './specs.mjs';

const out = fileURLToPath(new URL('../assets/', import.meta.url));
mkdirSync(out, { recursive: true });
for (const theme of ['light', 'dark']) {
  writeFileSync(join(out, `pagesift-${theme}.svg`), renderCard(pagesift, theme, diagrams, 'hero'), 'utf8');
  for (const s of crates) writeFileSync(join(out, `${s.slug}-${theme}.svg`), renderCard(s, theme, diagrams), 'utf8');
}
