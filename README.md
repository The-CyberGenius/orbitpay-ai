# OrbitPay AI 🚀

**AI-written Stellar payment requests in one tap.** Freelancers describe what they're charging for; OrbitPay AI writes the payment note, builds a SEP-7 payment URI + QR code, and settles on Stellar in seconds.

Built for **Stellar Hacks: Full Orbit** ($10,000 in XLM, deadline 29 Dec 2026 20:00 UTC).

## What it does
1. **Generate + fund a Stellar testnet wallet** in-browser (keypair via Stellar SDK, funded by Friendbot).
2. **Describe the charge** — client, purpose, amount, tone. The AI note writer drafts a friendly/professional/short payment message.
3. **Share the request** — SEP-7 `web+stellar:pay` URI with destination, amount, memo and message, rendered as a QR code + copyable link.
4. **Pay it (testnet demo)** — builds, signs and submits a real Stellar **testnet** payment transaction via Horizon, then links the tx hash on Stellar Expert.

## Run it
No build step, no API keys, no real money (testnet only).

```bash
cd stellar-hacks-mvp
npm start          # or: python3 -m http.server 8080
# open http://localhost:8080
```

## Tech
- Stellar JS SDK (CDN) — keypairs, Horizon testnet, transaction building/signing
- SEP-7 payment URIs, Friendbot testnet funding, QRCode.js
- AI note writer: local template intelligence (zero-key demo); `aiNote()` in `app.js` is the single swap point for an LLM API in production

## Safety
Testnet only. Secrets are generated in-browser, never sent anywhere, and only ever sign testnet transactions. Never use this demo with mainnet keys.

## Roadmap
Mainnet + USDC asset support, saved invoices, payment-status webhooks, LLM-written notes, freelancer profiles.
