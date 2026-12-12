import assert from "node:assert/strict";
import test from "node:test";
import { forestTileUrl } from "../src/components/forestTiles.mjs";

test("the optional forest overlay is absent without a usable key", () => {
  for (const key of [undefined, "", "   "]) {
    assert.equal(forestTileUrl(key), null);
  }
});

test("the tile template preserves Leaflet coordinates and encodes the key", () => {
  const url = forestTileUrl("  demo+key&x=1  ");
  assert.match(url, /\/{z}\/{x}\/{y}\.png\?/);
  assert.deepEqual([...new URL(url).searchParams], [["x-api-key", "demo+key&x=1"]]);
});
