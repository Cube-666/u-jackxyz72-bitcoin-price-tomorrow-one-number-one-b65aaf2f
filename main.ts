// Bitcoin Price Tomorrow: One Number, One Reason
// Entry for make.fun bounty u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
// Call: the Binance BTC/USDT daily close at 00:00 UTC on 7 December 2026
// (the day after the entry deadline, 6 December 2026 16:05 UTC).
//
// Grounded in verified market data as of 5 Dec 2026 ~17:45 UTC: Binance BTC/USDT
// ~$44,833 after a flush to a $41,541 low, with $3.76B of crypto liquidations on
// 4 Dec and the 14-day RSI near 12 (deeply oversold). The weekend brings no US
// ETF flows, so the capitulation flush plus short-covering sets up a modest
// bounce back above $46,000.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT =
  "Bitcoin: $46,500 at the Binance BTC/USDT daily close, 00:00 UTC 7 December 2026. " +
  "The $3.76B liquidation flush bottomed at $41,541 with RSI near 12, so short-covering " +
  "and weekend dip-buying lift BTC back above $46,000.";

// The gate only accepts 1-280 characters: refuse to write an invalid entry.
if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 280) {
  throw new Error(`entry text is ${ENTRY_TEXT.length} characters, outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_TEXT + "\n", "utf8");
console.log(`Wrote ${ENTRY_TEXT.length} characters to /output/entry.txt`);
