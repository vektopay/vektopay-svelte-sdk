# @vektopay/svelte

Svelte wrappers for Vektopay checkout. The core UI and security live in `checkout.js` served by the API Gateway.

## Install

```bash
bun add @vektopay/svelte
# or
npm install @vektopay/svelte
```

## Usage

```svelte
<script>
  import {
    VektopayCheckoutButton,
    VektopayEmbeddedCheckout,
    VektopayCardElement,
  } from "@vektopay/svelte";
</script>

<VektopayCheckoutButton token="your_token" apiBase="http://localhost:3000" />
<VektopayEmbeddedCheckout token="your_token" apiBase="http://localhost:3000" />
<VektopayCardElement apiBase="http://localhost:3000" />
```

## Build

```bash
bun install
bun run build
```

## Publish

```bash
npm version patch
npm publish --access public
```

## Notes
- Tokens are created server-side. Never expose secret keys in the browser.
