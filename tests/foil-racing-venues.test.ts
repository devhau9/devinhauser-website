import assert from "node:assert/strict";
import { test } from "node:test";

import { VENUE_IDS, venueUrl } from "../src/lib/foil-racing.ts";

test("jedes Revier hat eine eigene Seite auf foilracing3d.com", () => {
  const urls = VENUE_IDS.map(venueUrl);
  assert.equal(new Set(urls).size, VENUE_IDS.length);
  for (const url of urls) assert.match(url, /^https:\/\/foilracing3d\.com\/[a-z-]+-windsurf-game\.html$/);
});
