<script>
import { onDestroy, onMount } from "svelte";

export const token = "";
export const apiBase = undefined;
export const className = undefined;

let handle = null;
const id = `rp-embed-${Math.random().toString(36).slice(2)}`;

const scriptCache = new Map();
const vektopayWindow = () => window;

function normalizeBase(base) {
  return base ? base.replace(/\/$/, "") : "";
}

async function loadCheckoutScript(base) {
  const origin = normalizeBase(base);
  const src = `${origin}/checkout.js`;
  if (scriptCache.has(src)) return scriptCache.get(src);
  const promise = new Promise((resolve, reject) => {
    if (typeof window === "undefined") return resolve();
    if (vektopayWindow().VektopayCheckout) return resolve();
    if (document.querySelector(`script[src=\"${src}\"]`)) return resolve();
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("checkout_script_load_failed"));
    document.head.appendChild(script);
  });
  scriptCache.set(src, promise);
  return promise;
}

onMount(async () => {
  await loadCheckoutScript(apiBase);
  handle =
    vektopayWindow().VektopayCheckout?.embed({
      token,
      apiBase,
      mount: `#${id}`,
    }) || null;
});

onDestroy(() => {
  handle?.close?.();
});
</script>

<div id={id} class={className}></div>
