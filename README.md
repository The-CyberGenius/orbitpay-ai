# OrbitPay AI

**Tone-aware Stellar payment requests — describe the charge, share a QR, get paid in seconds.**

A freelancer describes what they're charging for; OrbitPay drafts the payment note, packs it into a SEP-7 payment link + QR code, and the client pays in one scan — no awkward "please pay me" messages, no copying 56-character addresses.

| | |
|---|---|
| **Live demo** | https://the-cybergenius.github.io/orbitpay-ai/ |
| **Demo video** (70s, unlisted) | https://youtu.be/Azb1l4rRaG8 |
| **DoraHacks build** | https://dorahacks.io/build/56863 |
| **Repo** | https://github.com/The-CyberGenius/orbitpay-ai |
| **Built for** | Stellar Hacks: Full Orbit (submission deadline extended to 1 Jan 2027) |

> **Verified testnet proof:** tx [`c1dc02d4c44890a1cc0b58cf81158cc6ca631f7bace19eb56b8a379e271bd3db`](https://stellar.expert/explorer/testnet/tx/c1dc02d4c44890a1cc0b58cf81158cc6ca631f7bace19eb56b8a379e271bd3db) — 25 testnet XLM, memo `orbitpay-my711jrb`, ledger 6484716. Click it: amount and memo match the demo flow below.

---

## What it is, who it's for

**Problem:** Freelancers and small sellers lose time and sales at the last step — asking for money. The message feels awkward, bank details are long and error-prone, and international payments are slow and expensive. Crypto fixes settlement but not the asking; raw addresses scare clients off.

**Solution:** OrbitPay is a friendly front-end for a protocol Stellar already designed. SEP-7 URIs carry destination, amount, memo and message into any Stellar wallet, pre-filled. OrbitPay adds the part SEP-7 doesn't: drafting the ask itself, in the right tone.

**Who:** freelancers and small sellers billing clients anywhere — especially the ~15M+ freelancers in India billing foreign clients who will scan a QR faster than they'll wire money.

## How it works

| Step | What happens | Stellar tech |
|---|---|---|
| 1. Wallet | Keypair generated in-browser, funded instantly | `StellarSdk.Keypair.random()` + Friendbot |
| 2. Describe | Client, purpose, amount, tone (friendly / professional / short) → payment note | Local tone-aware templates (`aiNote()` in `app.js`) |
| 3. Request | Note + amount + memo packed into a payment link and QR | **SEP-7** `web+stellar:pay` URI + QRCode.js |
| 4. Settle | One click builds, signs and submits the payment; hash linked to explorer | Horizon testnet `TransactionBuilder` + `Operation.payment` + `Memo.text` |

Why Stellar: SEP-7 is native to the network; settlement takes seconds for a fraction of a cent, which makes small freelancer invoices economical; memos (`orbitpay-<id>`) tie each payment to an invoice for reconciliation. The same flow ports to mainnet USDC on Stellar — the asset freelancers actually want to be paid in.

## Judge path — verify it in under 2 minutes

No install, no API keys, no real money. Everything runs on **Stellar testnet**.

1. Open the [live demo](https://the-cybergenius.github.io/orbitpay-ai/).
2. Click **Generate + fund testnet wallet** → a real keypair is created in your browser and funded via **Friendbot**. Address + balance appear on screen.
3. The form is pre-filled (25 XLM · "AI chatbot setup for a small business" · client "Alex" · friendly). Change anything, or just click **Generate payment request**.
4. You get a tone-aware note, a **QR code**, and a copyable **SEP-7 `web+stellar:pay` URI** with destination, amount, memo and message.
5. Click **Pay it now (testnet demo)** → a **real signed Stellar testnet transaction** is submitted via Horizon; the tx hash links to Stellar Expert. Amount, memo (`orbitpay-…`) and source account match what you just created.

That last click is the proof: not a mockup — a transaction lands on Stellar testnet, verifiable on a public explorer. (Stronger variant: generate a second wallet in another tab, paste its address as destination, and watch XLM move between two distinct accounts.)

## How to run

No build step, no dependencies to install, no `.env`, no secrets.

```bash
git clone https://github.com/The-CyberGenius/orbitpay-ai.git
cd orbitpay-ai
npm start            # = python3 -m http.server 8080
# open http://localhost:8080
```

Any static server works (`python3 -m http.server 8080`, `npx serve .`). Use a server rather than `file://` so the CDN SDKs and Friendbot/Horizon calls behave normally.

**Requirements:** a modern browser + internet. Stellar SDK 12.3.0 and QRCode.js load from CDN; Friendbot and Horizon testnet are public endpoints. Environment variables: none.

**Deploy:** GitHub Pages from branch `main`, folder `/ (root)` — live at the demo URL above. Vercel/Netlify also work as a plain static site (no build command, output = root).

## Code map

- `index.html` — light, explorer-style UI (stats bar, cards, proof table); loads Stellar SDK + QRCode.js from CDN.
- `app.js` — all logic, no framework:
  - `fund()` → Friendbot funding; `balance()` → Horizon `loadAccount`.
  - `aiNote({client, purpose, amount, tone})` → tone-aware note generation; the single LLM swap point.
  - SEP-7 URI: `web+stellar:pay?destination=…&amount=…&memo=orbitpay-…&memo_type=MEMO_TEXT&msg=<note>`, rendered as QR + copyable text. Destination validated with `StrKey.isValidEd25519PublicKey`.
  - `payDemo` → `TransactionBuilder` (testnet passphrase, `BASE_FEE`, 60s timeout) + `Operation.payment` (native XLM) + `Memo.text`, signed with the in-tab keypair, submitted via Horizon.
- `styles.css` — single-file light theme, mobile-friendly (the QR is meant to be scanned from a phone).

## Honest status — what's real, what's not

**Real and working:** in-browser keypair generation, Friendbot funding, SEP-7 URI + QR generation, and signed payment submission to Stellar testnet via Horizon — with the verified proof tx above.

**Not yet / mocked, stated plainly:**

- **The note writer is local templates, not an LLM.** `aiNote()` generates tone-aware notes from templates so the demo never breaks on a missing API key or quota. It is one isolated function; production swaps it for a single LLM call with the same inputs/outputs, and nothing else in the payment flow changes.
- **Testnet only.** No mainnet, no real funds. Secrets are generated in-browser, never transmitted or stored, and only ever sign testnet transactions. Never use this demo with mainnet keys.
- **Demo payer is the generated wallet** (itself, or a second demo wallet). In production the client pays by opening the SEP-7 link/QR in their own Stellar wallet; OrbitPay never custodies funds.
- **Native XLM only.** No USDC yet, no saved invoices, accounts, or payment-status tracking.

## Roadmap

1. **Mainnet + USDC** — same SEP-7 flow, `Asset` switched to Circle USDC on Stellar; Freighter wallet-connect instead of generated keys.
2. **LLM notes** — swap `aiNote()` for a real model: multilingual (incl. Hinglish), per-client tone memory.
3. **Self-tracking invoices** — watch Horizon for the memo, auto-mark paid, notify the freelancer.
4. **Freelancer profiles** — a permanent OrbitPay page per freelancer; clients pay any amount with a note, no invoice needed.

---

*Built by Shiva Prajapat ([@The-CyberGenius](https://github.com/The-CyberGenius)) for Stellar Hacks: Full Orbit.*
