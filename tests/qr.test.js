import test from "node:test";
import assert from "node:assert/strict";
import { printQrSvg } from "../src/qr.js";

test("print QR is a static inline SVG with quiet zone", () => {
  assert.match(printQrSvg, /^<svg class="sheet-qr" viewBox="0 0 33 33"/);
  assert.match(printQrSvg, /<rect width="33" height="33" fill="#fff"\/>/);
  // Finder pattern of the top-left corner starts after the 2-module quiet zone.
  assert.match(printQrSvg, /M2 2h7v1h-7z/);
});
