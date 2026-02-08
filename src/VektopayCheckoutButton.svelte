<script>
import { loadCheckoutScript } from "./loadCheckoutScript";

export let token = "";
export let apiBase = undefined;
export let label = "Open Checkout";

const vektopayWindow = () => window;

async function handleClick() {
  await loadCheckoutScript({ apiBase });
  vektopayWindow().VektopayCheckout?.open({ token, apiBase });
}
</script>

<button type="button" on:click={handleClick}>
  <slot>{label}</slot>
</button>
