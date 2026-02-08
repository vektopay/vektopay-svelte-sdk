<script>
import { onDestroy, onMount } from "svelte";
import { loadCheckoutScript } from "./loadCheckoutScript";

export let token = "";
export let apiBase = undefined;
export let className = undefined;

let handle = null;
const id = `rp-embed-${Math.random().toString(36).slice(2)}`;

const vektopayWindow = () => window;

onMount(async () => {
  await loadCheckoutScript({ apiBase });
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
