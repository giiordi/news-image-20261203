/**
 * Deliver the finished Thursday Herald front page without altering its bytes.
 * The seven stories on the 3 December 2026 edition cover:
 * - Xi welcoming Kim Jong Un to Beijing for a state visit.
 * - Warren Buffett's death at 96.
 * - Michael Caine's death at 93.
 * - India's delimitation bill: 850 seats and a 33% women's quota.
 * - Fifty migrants dying in a capsizing off Mauritania.
 * - A boom and rising smoke over Riyadh's Olaya district.
 * - The Epstein files bill heading to Trump's desk.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const posterBytes = readFileSync(new URL('./entry.png', import.meta.url));
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(destination, { recursive: true });
writeFileSync(resolve(destination, 'entry.png'), posterBytes);
