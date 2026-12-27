# Submission pack — Stellar Hacks: Full Orbit

**Deadline: 29 Dec 2026, 20:00 UTC** · Prizes top 10: $3,000 / $2,000 / $1,250 / $1,000 / $750 / $400×5 in XLM
Hackathon: https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail

## Project name
OrbitPay AI

## Tagline
AI-written Stellar payment requests — describe the charge, share a QR, get paid in seconds.

## Description (paste-ready)
OrbitPay AI helps freelancers get paid on Stellar without writing awkward payment messages or copying long addresses. You describe what you're charging for, pick a tone, and OrbitPay AI writes the payment note and generates a SEP-7 payment request (destination, amount, memo, message) as a QR code and shareable link. The demo runs fully on Stellar testnet: it generates and Friendbot-funds a wallet in-browser, then builds, signs and submits a real testnet payment via Horizon, linking the transaction hash on Stellar Expert. No API keys, no real money, secrets never leave the browser tab. Next steps: mainnet USDC, saved invoices, payment webhooks, and LLM-powered notes.

## Demo script (60–90 seconds)
1. Open the app. "This is OrbitPay AI — payment requests on Stellar, written by AI."
2. Click **Generate + fund testnet wallet**. Show the address + 10,000 testnet XLM balance.
3. Fill: amount 25 XLM, purpose "AI chatbot setup for a small business", client "Alex", tone friendly.
4. Click **Generate**. Read the AI note aloud, show the QR + SEP-7 link.
5. Click **Pay it now (testnet demo)**. Show "Paid ✅", open the Stellar Expert testnet tx link.
6. Close: "Freelancers anywhere can request payment in seconds — that's OrbitPay AI on Stellar."

## What Shiva must do to submit
1. Create a **public GitHub repo** (e.g. `orbitpay-ai`), push this folder, confirm README renders.
2. (Optional but strong) Deploy free: GitHub Pages / Vercel / Netlify — static site, no build. Paste the live URL in the submission.
3. Record the 60–90s demo video above (screen record + voice), upload unlisted to YouTube/Loom.
4. Run it once yourself and copy the **testnet tx hash** from step 5 into the submission as proof it runs on Stellar testnet.
5. Submit on DoraHacks before **29 Dec 20:00 UTC** (01:30 IST, 30 Dec): project name, tagline, description above, repo link, live URL, demo video, tx hash.
6. If you win: ID check + W-8BEN form (non-US winner), payout in XLM to your wallet.
