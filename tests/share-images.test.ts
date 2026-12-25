import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { SHARE_IMAGES, shareImage } from "../src/lib/share-images.ts";

test("jede Seite mit eigenem Vorschaubild hat beide Sprachfassungen als kleine JPG-Datei", () => {
  const names = Object.values(SHARE_IMAGES);
  assert.equal(new Set(names).size, names.length);
  for (const path of Object.keys(SHARE_IMAGES)) {
    for (const lang of ["de", "en"] as const) {
      const file = `public${shareImage(path, lang)}`;
      assert.ok(existsSync(file), file);
      assert.ok(readFileSync(file).length < 200_000, `${file} ist zu gross`);
    }
  }
});

test("ohne eigenes Bild gilt das Standardbild", () => {
  assert.equal(shareImage("/imprint", "de"), undefined);
});
