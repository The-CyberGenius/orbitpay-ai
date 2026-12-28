# OrbitPay AI 🚀

**Tone-aware Stellar payment requests — describe the charge, share a QR, get paid in seconds.** A freelancer describes what they're charging for; OrbitPay drafts the payment note from tone-aware templates (no LLM in the demo — see “About the AI” below), builds a SEP-7 payment URI + QR code, and settles on Stellar in seconds — no awkward "please pay me" messages, no copying 56-character addresses.

Built for **Stellar Hacks: Full Orbit** ($10,000 in XLM · deadline 29 Dec 2026, 20:00 UTC).
DoraHacks build: https://dorahacks.io/build/56863 · Repo: https://github.com/The-CyberGenius/orbitpay-ai

> **Live demo:** https://the-cybergenius.github.io/orbitpay-ai/
> **Testnet proof:** _paste tx hash + Stellar Expert link here after one demo run (evidence plan below)_

---

## ⚡ Judge path — verify it works in under 2 minutes

No install, no API keys, no real money. Everything runs on **Stellar testnet**.

1. Open the live demo (or run locally, below).
2. Click **Generate + fund testnet wallet** → a real Stellar keypair is created in your browser and funded with 10,000 testnet XLM via **Friendbot**. Your address + balance appear on screen.
3. The form is pre-filled (25 XLM · "AI chatbot setup for a small business" · client "Alex" · friendly tone). Change anything, or just click **Generate AI payment request**.
4. You get: a tone-aware payment note (local templates), a **QR code**, and a copyable **SEP-7 `web+stellar:pay` URI** carrying destination, amount, memo and message.
5. Click **Pay it now (testnet demo)** → the app builds, signs and submits a **real Stellar testnet transaction** via Horizon and shows the tx hash with a **Stellar Expert** link. Open it: amount, memo (`orbitpay-…`) and source account match what you just created.

That last click is the proof: this is not a mockup — a signed transaction lands on Stellar testnet and is independently verifiable on a public explorer.

**Stronger variant (two wallets, 30 extra seconds):** open the demo in a second tab, generate a wallet there and copy its address. Paste it as the destination in the first tab before generating. Now the payment moves XLM between two distinct accounts — watch both balances change on Stellar Expert.

---

## The problem

Freelancers and small sellers lose time and sales at the last step: asking for money. Writing the message feels awkward, bank/wire details are long and error-prone, and international payments are slow and expensive. Crypto fixes settlement but not the asking — raw addresses scare clients off.

## The solution

OrbitPay AI turns "describe the job" into a shareable payment request:

| Step | What happens | Stellar tech used |
|---|---|---|
| 1. Wallet | Keypair generated in-browser, funded instantly | Stellar SDK `Keypair.random()` + Friendbot |
| 2. Describe | Client, purpose, amount, tone (friendly / professional / short) | Tone-aware template note writer (`aiNote()` in `app.js`, LLM swap point) |
| 3. Request | Note + amount + memo packed into a payment link and QR | **SEP-7** `web+stellar:pay` URI + QRCode.js |
| 4. Settle | One click builds, signs, submits the payment; hash linked to explorer | Horizon testnet `TransactionBuilder` + `Operation.payment` + `Memo.text` |

### Why Stellar specifically
- **SEP-7** is a native standard for exactly this: a URI any Stellar wallet can open pre-filled with destination, amount, memo and message. OrbitPay is a friendly front-end for a protocol Stellar already designed.
- **Seconds + fractions of a cent** per transaction make small freelancer invoices economical, unlike wires or card fees on cross-border work.
- **Memo support** ties each payment to an invoice (`orbitpay-<id>`), which is what makes reconciliation/automation possible later.
- The same flow ports directly to **mainnet USDC** on Stellar — the asset freelancers actually want to be paid in.

### About the "AI"
Honest note for judges: the demo note writer is **local template intelligence** (tone-aware generation, zero API keys) so the demo never breaks on a missing key or quota. `aiNote()` in `app.js` is the single, isolated swap point — in production it becomes one LLM API call with the same inputs/outputs, and nothing else in the payment flow changes.

---

## Run it locally

No build step, no dependencies to install, no `.env`.

```bash
git clone https://github.com/The-CyberGenius/orbitpay-ai.git
cd orbitpay-ai
npm start                      # = python3 -m http.server 8080
# open http://localhost:8080
```

Alternatives: `python3 -m http.server 8080`, or `npx serve .` — any static server works. (A server is needed rather than `file://` so the CDN SDKs and Friendbot/Horizon calls behave normally.)

**Requirements:** a modern browser + internet (Stellar SDK and QRCode.js load from CDN; Friendbot/Horizon are public testnet endpoints).

## Deploy the live demo (2 minutes, free)

**GitHub Pages (recommended — same repo judges already have):**
1. Repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.
2. Wait ~1 minute → live at `https://the-cybergenius.github.io/orbitpay-ai/`.
3. Open it, run the 2-minute judge path once end-to-end, then add the URL to the DoraHacks submission (Manage Submission → edit).

**Or Vercel/Netlify:** import the repo / drag the folder in — static site, no build command, output directory = root.

---

## 🧾 Testnet transaction evidence

Fill this table after one successful demo run, then mirror the hash + link into the DoraHacks submission. Judges award "working product" points for evidence they can click, not claims.

| Field | Value |
|---|---|
| Tx hash | _paste 64-char hash from the "Paid ✅" line_ |
| Stellar Expert (testnet) | `https://stellar.expert/explorer/testnet/tx/<hash>` |
| Source account | _G… address shown in step 1_ |
| Destination | _same wallet (self-payment demo) or second-tab wallet_ |
| Amount / asset | 25 XLM (testnet) |
| Memo | `orbitpay-…` (matches the SEP-7 URI) |
| Date/time (UTC) | _when you ran it_ |
| Screenshot | _explorer page showing successful payment — attach to submission if uploads allow_ |

**Capture checklist (do this once, carefully):**
1. Run the judge path above; prefer the two-wallet variant so source ≠ destination.
2. On "Paid ✅", copy the **tx hash** immediately; open the Stellar Expert link and confirm: status *successful*, amount 25 XLM, memo starts `orbitpay-`.
3. Screenshot the explorer page (hash + amount + memo visible).
4. Paste hash, link, accounts, memo and timestamp into the table above; commit.
5. Edit the DoraHacks build (https://dorahacks.io/build/56863 → Manage Submission) and add: live demo URL, tx hash, explorer link, demo video link.
6. Re-open the explorer link in a private/incognito window to confirm it resolves for judges without any login.

**Never** paste the wallet secret anywhere — it is not needed as evidence and must stay in the browser tab.

---

## How it works (for code reviewers)

- `index.html` — three-step UI (wallet → describe → share/pay); loads Stellar JS SDK 12.3.0 + QRCode.js from CDN.
- `app.js` (~66 lines, no framework):
  - `fund()` → Friendbot testnet funding; `balance()` → Horizon `loadAccount`.
  - `aiNote({client, purpose, amount, tone})` → tone-aware note generation; the one LLM swap point.
  - SEP-7 URI assembly: `web+stellar:pay?destination=…&amount=…&memo=orbitpay-…&memo_type=MEMO_TEXT&msg=<note>`, rendered as QR + copyable text.
  - `payDemo` → `TransactionBuilder` (testnet passphrase, `BASE_FEE`, 60s timeout) + `Operation.payment` (native XLM) + `Memo.text`, signed with the in-tab keypair, submitted via Horizon; result hash linked to Stellar Expert.
  - Destination is validated with `StrKey.isValidEd25519PublicKey` before generating a request.
- `styles.css` — single-file styling, mobile-friendly (the QR is meant to be scanned from a phone).

## Safety & limitations

- **Testnet only.** Secrets are generated in-browser, never transmitted, never stored, and only ever sign testnet transactions. Never use this demo with mainnet keys or real funds.
- The demo payer is the generated wallet itself (or a second demo wallet) — in production the client pays by opening the SEP-7 link/QR in their own Stellar wallet; OrbitPay never custodies funds.
- Native XLM only in the demo; no saved invoices, accounts, or payment-status tracking yet (see roadmap).

## Roadmap

1. **Mainnet + USDC** — same SEP-7 flow, `Asset` switched to Circle USDC on Stellar; wallet-connect (Freighter) instead of generated keys.
2. **LLM notes** — swap `aiNote()` for a real model: multilingual (incl. Hinglish), per-client tone memory.
3. **Invoices that track themselves** — watch Horizon for the memo, auto-mark paid, webhook/WhatsApp notification to the freelancer.
4. **Freelancer profiles** — a permanent `orbitpay` page per freelancer; clients pay any amount with a note, no invoice needed.

## Market fit

India alone has ~15M+ freelancers, most billing foreign clients who already hold crypto or will scan a QR faster than they'll wire money. OrbitPay's wedge is the *ask*, not the rail: the tone-aware note drafts the message, SEP-7 carries it, Stellar settles it in seconds for a fraction of a cent. Every payment request shared is also an ad for Stellar to a non-crypto client.

---

*Built by Shiva Prajapat ([@The-CyberGenius](https://github.com/The-CyberGenius)) for Stellar Hacks: Full Orbit. MIT licensed.*
