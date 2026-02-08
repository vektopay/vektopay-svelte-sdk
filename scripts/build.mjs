import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(".");
const dist = resolve(root, "dist");
mkdirSync(dist, { recursive: true });

writeFileSync(
  resolve(dist, "index.js"),
  [
    'export { default as VektopayEmbeddedCheckout } from "../src/VektopayEmbeddedCheckout.svelte";',
    'export { default as VektopayCheckoutButton } from "../src/VektopayCheckoutButton.svelte";',
    'export { default as VektopayCardElement } from "../src/VektopayCardElement.svelte";',
    'export { loadCheckoutScript } from "../src/loadCheckoutScript";',
    "",
  ].join("\n"),
  "utf8",
);

writeFileSync(
  resolve(dist, "index.d.ts"),
  [
    "export const VektopayEmbeddedCheckout: any;",
    "export const VektopayCheckoutButton: any;",
    "export const VektopayCardElement: any;",
    "export function loadCheckoutScript(options?: { apiBase?: string }): Promise<void>;",
    "",
  ].join("\n"),
  "utf8",
);
