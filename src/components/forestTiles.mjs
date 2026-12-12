/** Return the Global Forest Watch tile template, or null when no key is configured. */
export function forestTileUrl(key) {
  const apiKey = key?.trim();
  if (!apiKey) return null;
  return `https://tiles.globalforestwatch.org/umd_tree_cover_loss/v1.11/tcd_30/{z}/{x}/{y}.png?x-api-key=${encodeURIComponent(apiKey)}`;
}
