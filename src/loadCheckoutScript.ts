type CheckoutScriptOptions = {
  apiBase?: string;
};

declare global {
  interface Window {
    VektopayCheckout?: unknown;
    VektopayElements?: unknown;
  }
}

const scriptCache = new Map<string, Promise<void>>();

function normalizeBase(apiBase?: string) {
  return apiBase ? apiBase.replace(/\/$/, "") : "";
}

export async function loadCheckoutScript({ apiBase }: CheckoutScriptOptions = {}) {
  const base = normalizeBase(apiBase);
  const src = `${base}/checkout.js`;
  if (scriptCache.has(src)) return scriptCache.get(src) as Promise<void>;

  const promise = new Promise<void>((resolve, reject) => {
    if (typeof window === "undefined") return resolve();
    if (window.VektopayCheckout && window.VektopayElements) return resolve();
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

