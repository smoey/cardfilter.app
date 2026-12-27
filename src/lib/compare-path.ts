/**
 * High-intent SEO head-to-head comparison pairs generated statically in both EN & ZH.
 */
export const POPULAR_COMPARE_PAIRS: [string, string][] = [
  ["etherfi-cash", "redotpay"],
  ["etherfi-cash", "kast-card"],
  ["etherfi-cash", "bleap-card"],
  ["redotpay", "kast-card"],
  ["redotpay", "pokepay-virtual"],
  ["safepal-fiat24", "redotpay"],
  ["safepal-fiat24", "pokepay-virtual"],
  ["bybit-card", "redotpay"],
  ["bybit-card", "etherfi-cash"],
  ["bitget-wallet-card", "redotpay"],
  ["jupiter-card", "kast-card"],
  ["etherfi-cash", "plasma-one"],
  ["etherfi-cash", "tria-signature"],
  ["etherfi-cash", "solid-prime"],
  ["lava-card", "coinbase-card"],
  ["bleap-card", "gnosis-pay"],
  ["redotpay", "ypt-card"],
  ["metamask-card", "etherfi-cash"],
];

const popular = new Set(POPULAR_COMPARE_PAIRS.map(([a, b]) => a + "-vs-" + b));

export function comparePath(slugs: string[]) {
  const pair = slugs.join("-vs-");
  if (slugs.length === 2 && popular.has(pair)) return `/compare/${pair}`;
  return `/compare?cards=${slugs.map(encodeURIComponent).join(",")}`;
}
