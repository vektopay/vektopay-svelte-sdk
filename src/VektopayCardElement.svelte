<script>
import { onMount } from "svelte";
import { loadCheckoutScript } from "./loadCheckoutScript";

export let apiBase = undefined;

const id = `rp-card-${Math.random().toString(36).slice(2)}`;
const vektopayWindow = () => window;

onMount(async () => {
  await loadCheckoutScript({ apiBase });
  await vektopayWindow().VektopayElements?.createCard(`#${id}`, { apiBase });
});
</script>

<div id={id}></div>
