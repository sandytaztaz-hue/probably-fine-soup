// probably-fine-soup — a one-line prediction about ordinary life in 2030.
// Writes the line to /output/entry.txt (UTF-8, single line).

import { mkdirSync, writeFileSync } from 'node:fs';

// The joke in one breath: the fridge does the shopping and the worrying,
// but the oldest kitchen ritual of all still gets the final say.
const line: string =
  "In 2030, my smart fridge will order the oat milk, red-flag the three-week-old soup, and still lose to the sniff test and my verdict: 'Probably fine.'";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line + '\n', 'utf8');
