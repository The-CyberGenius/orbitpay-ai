# Submission pack — Stellar Hacks: Full Orbit

**Status: SUBMITTED 27 Dec 2026** · Build: https://dorahacks.io/build/56863 · Repo: https://github.com/The-CyberGenius/orbitpay-ai
**Deadline: 29 Dec 2026, 20:00 UTC** (30 Dec, 01:30 IST) — edits allowed until then via Manage Submission.
Prizes (top 10, in XLM): $3,000 / $2,000 / $1,250 / $1,000 / $750 / $400 ×5 · Hackathon: https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail
Judging: working product 30 · innovation 25 · market fit 25 · code quality 20. Every edit below targets those four.

**Still to add before deadline (highest impact first):**
1. ☑ Live demo URL: https://the-cybergenius.github.io/orbitpay-ai/ (add to DoraHacks via Manage Submission)
2. ☐ Testnet tx hash + Stellar Expert link (one demo run — evidence plan below)
3. ☐ 60–90s demo video link (script below)
4. ☐ Join the Stellar Hacks Telegram group (submission said "No but I will soon!" — keep the promise; organisers may ask questions there)
5. ☐ Push updated README to GitHub so repo and submission match

---

## Project name
OrbitPay AI

## Tagline
Tone-aware Stellar payment requests — describe the charge, share a QR, get paid in seconds.

## Short description (brief field, paste-ready)
Tone-aware payment note (local templates, no LLM in the demo) that generates a Stellar testnet SEP-7 payment link and QR code, with a one-click testnet pay demo that submits a real transaction via Horizon.

## Long description (paste-ready)
OrbitPay AI helps freelancers get paid on Stellar without writing awkward payment messages or copying long addresses.

**Problem:** the hardest part of getting paid isn't settlement — it's the ask. Freelancers freeze over wording, clients mistype addresses, and cross-border wires are slow and expensive.

**Solution:** describe the charge (client, purpose, amount, tone) and OrbitPay drafts the payment note from tone-aware templates and generates a SEP-7 payment request — destination, amount, invoice memo and message — as a QR code and shareable `web+stellar:pay` link any Stellar wallet can open pre-filled.

**It works, verifiably:** the demo runs fully on Stellar testnet. It generates and Friendbot-funds a wallet in-browser, then builds, signs and submits a real testnet payment via Horizon and links the transaction hash on Stellar Expert. No API keys, no real money, secrets never leave the browser tab. Judges can verify end-to-end in under two minutes: open the live demo → generate wallet → generate request → pay → open the explorer link.

**Why Stellar:** SEP-7 is Stellar's native standard for payment requests; seconds-fast, sub-cent transactions make small invoices economical; memos tie payments to invoices for automatic reconciliation. The same flow ports directly to mainnet USDC.

**Honest AI note:** the demo note writer is local tone-aware template intelligence (zero-key, never breaks); `aiNote()` in `app.js` is the single swap point for an LLM API in production.

**Next:** mainnet USDC + Freighter wallet-connect, LLM notes (incl. Hinglish), memo-watching auto-paid invoices with webhooks, freelancer payment pages.

Live demo: https://the-cybergenius.github.io/orbitpay-ai/ · Repo: https://github.com/The-CyberGenius/orbitpay-ai · Testnet tx: <paste hash + Stellar Expert link> · Video: <paste link>

## Organiser Q&A (already answered — keep consistent if editing)
- Joined Stellar Hacks Telegram group? "No but I will soon!" → **actually join before deadline.**
- Telegram: @The-CyberGenius · Backup contact: WhatsApp (as submitted).
- Terms: agreed.

---

## 🎬 Demo script (60–90 seconds, record exactly this)

Setup before recording: live demo open, browser zoom ~110%, notifications off, second tab ready if doing the two-wallet variant. Screen-record with voice (phone voiceover is fine). Title: **"OrbitPay AI — Tone-aware Stellar payment requests (Stellar Hacks demo)"**. Upload unlisted to YouTube/Loom; paste link into submission + README.

| Time | On screen | Say |
|---|---|---|
| 0:00–0:08 | App home | "Freelancers hate asking for money, and clients hate copying wallet addresses. This is OrbitPay AI — tone-aware payment requests on Stellar." |
| 0:08–0:20 | Click **Generate + fund testnet wallet**; point at address + 10,000 XLM | "One click creates a real Stellar wallet in the browser and funds it on testnet through Friendbot. No sign-up, no keys to manage." |
| 0:20–0:35 | Form pre-filled: 25 XLM, "AI chatbot setup for a small business", Alex, friendly. Click **Generate payment request** | "I just describe the charge — client, purpose, amount, tone — and OrbitPay drafts the message for me." |
| 0:35–0:50 | Read the note aloud; show QR + SEP-7 link; click **Copy payment link** | "That's a SEP-7 payment request: destination, amount, invoice memo and message in one QR or link. The client opens it in any Stellar wallet, pre-filled. No address typing, no awkward text." |
| 0:50–1:10 | Click **Pay it now (testnet demo)**; wait for "Paid ✅"; open Stellar Expert link | "And it settles for real — this builds, signs and submits an actual Stellar testnet transaction through Horizon. Here's the hash on Stellar Expert: 25 XLM, memo matching the invoice." |
| 1:10–1:25 | Back to app / QR close-up | "Next step is mainnet USDC and LLM-written notes. OrbitPay AI: describe the charge, share a QR, get paid in seconds — on Stellar." |

**30-second cut (if a short version is requested):** wallet click → generate → QR → pay → explorer hash, with the 0:00, 0:35 and 1:10 lines only.

**Fallbacks while recording:** Friendbot slow → keep talking ("funding takes a few seconds on testnet"), don't restart. Pay error → regenerate wallet and retry once; if it persists, show a previously captured explorer tx and say so honestly. Never show a wallet secret on screen (the app never displays one — keep it that way).

**Thumbnail/cover text:** "OrbitPay AI 🚀 Describe it. Share a QR. Stellar settles it." + QR screenshot.

---

## 🧾 Testnet tx evidence plan

Goal: one public, clickable proof that OrbitPay submits real Stellar transactions. Do this once, before the deadline, and mirror it in README + DoraHacks.

1. Open the **live demo** (not localhost — evidence should match what judges open).
2. Tab 1: **Generate + fund testnet wallet** (payer). Tab 2: generate another wallet, copy its address (recipient). Paste recipient as destination in Tab 1. *(Two distinct accounts = stronger proof than self-payment; self-payment is acceptable fallback.)*
3. Amount 25 XLM, purpose "AI chatbot setup for a small business", client "Alex", tone friendly → **Generate payment request**. Note the memo (`orbitpay-…`) in the SEP-7 URI.
4. **Pay it now (testnet demo)** → on "Paid ✅" copy the **tx hash** and open the Stellar Expert link.
5. Verify on the explorer: status successful · 25 XLM · source = Tab 1 wallet · destination = Tab 2 wallet · memo matches step 3.
6. Screenshot the explorer page (hash, amount, memo visible).
7. Fill the evidence table in README (hash, explorer URL, source, destination, amount, memo, UTC timestamp) and commit/push.
8. DoraHacks → build 56863 → **Manage Submission** → add live URL, tx hash, explorer link, video link → save. Re-open the build page and click every link as a judge would (private window, no login).
9. Keep the payer tab open until step 8 is done — the secret lives only there and is gone on refresh. It is never needed again after evidence is captured; do not paste it anywhere.

**If Friendbot/Horizon is down:** wait 10 minutes and retry; testnet resets occasionally, which is also why the tx should be captured close to the deadline but not at the last minute. Aim: evidence + video added by **29 Dec, 12:00 UTC** at the latest, leaving 8 hours of buffer.

---

## Final pre-deadline checklist

- [ ] Live demo URL opens in private window; judge path completes < 2 min
- [ ] README on GitHub = updated version, with live URL + evidence table filled
- [ ] DoraHacks build page: description, repo, live URL, tx hash/explorer, video — all links clicked and working
- [ ] Demo video plays unlisted, audio clear, ≤ 90s, no secrets visible
- [ ] Telegram group joined; watch Telegram + email for organiser questions
- [ ] Nothing in submission claims mainnet, real money, or LLM calls the demo doesn't make
- [ ] If top-10: ID check + W-8BEN (non-US winner), payout in XLM — have a Stellar wallet address ready

## Judge Q&A prep (one line each)
- **"Is the AI real?"** — Tone-aware local generation in the demo for zero-key reliability; `aiNote()` is the isolated LLM swap point, payment flow unchanged.
- **"Why not just send an address?"** — SEP-7 pre-fills amount + memo + message; the tone-aware note removes the awkward ask; QR removes typing errors.
- **"Who pays in production?"** — The client, from their own wallet via the SEP-7 link/QR. OrbitPay never custodies funds.
- **"Revenue model?"** — Free requests; paid tier for saved invoices, auto-paid tracking, webhooks and freelancer pages; small % only on optional hosted checkout.
- **"Why Stellar over other chains?"** — SEP-7 standard, sub-cent fees, memo-based reconciliation, and a direct path to mainnet USDC for freelancer payouts.
