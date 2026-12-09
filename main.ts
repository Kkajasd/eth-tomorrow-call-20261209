// ETH Tomorrow: Sharpest Price Call Wins — entry program (Node 22, stdlib only).
//
// Market snapshot at build time (2026-12-09 ~00:20 UTC): ETH $1,432, -0.8% on
// the day, after rebounding ~17% off the $1,243 weekend low that followed the
// quantum-cryptography scare sell-off. The bounce is stalling under $1,500
// resistance while US spot ETH ETFs have logged 13 straight sessions of net
// outflows. Catalyst for the call: the Federal Reserve's December 9 rate
// decision. Invalidation: one exact price, $1,500 — a trade above it means
// the bulls retook the level and the short thesis is dead. Wording revised
// in a second pass: "lands" replaces "reprices risk" so the catalyst reads as
// one dated event, not a vague market theme.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "ETH falls tomorrow as the Fed's December 9 rate decision lands and the bounce off $1,243 stalls below $1,500; the call is dead if ETH trades above $1,500.";

// Gate: 1-240 chars, UTF-8, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 240 || !ENTRY.trim()) {
  throw new Error(`entry must be 1-240 non-blank chars, got ${ENTRY.length}`);
}
if (!/\$1,500/.test(ENTRY) || !/falls/i.test(ENTRY)) {
  throw new Error("entry must state a direction and an exact invalidation price");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
