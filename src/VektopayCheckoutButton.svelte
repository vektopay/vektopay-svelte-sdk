<script>
export const token = "";
export const apiBase = undefined;
export const label = "Open Checkout";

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

async function handleClick() {
  await loadCheckoutScript(apiBase);
  vektopayWindow().VektopayCheckout?.open({ token, apiBase });
}
</script>

<button type="button" on:click={handleClick}>
  <slot>{label}</slot>
</button>
