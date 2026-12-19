import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";

// Exercise the files a plain directory server will use for bookmarked URLs.
for (const path of ["/", "/map/", "/login/", "/dashboard/", "/dashboard/map/"]) {
  const html = await readFile(join("out", path, "index.html"), "utf8");
  assert.match(html, /lang="pt-PT"/);
  assert.doesNotMatch(html, /\/_next\/image\?|type="password"/);
  if (path === "/") assert.match(html, /href="\/dashboard\/map\/"/);
  if (path === "/login/") assert.match(html, /url=\/dashboard\//);
  for (const [, url] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
    const { pathname } = new URL(url, "http://localhost");
    const file = join("out", pathname, pathname.endsWith("/") ? "index.html" : "");
    assert.ok((await stat(file)).isFile(), path + " links to a missing file " + url);
  }
}
await stat("out/images/drone-icon.svg");
console.log("Static pages, internal links, assets and the legacy login redirect passed.");
