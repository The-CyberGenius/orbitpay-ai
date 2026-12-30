# OrbitPay AI — Submission

**Status: SUBMITTED 27 Dec 2026** · Stellar Hacks: Full Orbit

## Links

- **Live demo:** https://the-cybergenius.github.io/orbitpay-ai/
- **DoraHacks submission:** https://dorahacks.io/build/56863
- **Demo video:** https://youtu.be/mswnmoWAtMg
- **Stellar testnet transaction:** https://stellar.expert/explorer/testnet/tx/c1dc02d4c44890a1cc0b58cf81158cc6ca631f7bace19eb56b8a379e271bd3db
- **Repository:** https://github.com/The-CyberGenius/orbitpay-ai

## Project name

OrbitPay AI

## Tagline

Tone-aware Stellar payment requests — describe the charge, share a QR, get paid in seconds.

## Short description

Tone-aware payment note (local templates, no LLM in the demo) that generates a Stellar testnet SEP-7 payment link and QR code, with a one-click testnet pay demo that submits a real transaction via Horizon.

## Long description

OrbitPay AI helps freelancers get paid on Stellar without writing awkward payment messages or copying long addresses.

**Problem:** the hardest part of getting paid isn't settlement — it's the ask. Freelancers freeze over wording, clients mistype addresses, and cross-border wires are slow and expensive.

**Solution:** describe the charge (client, purpose, amount, tone) and OrbitPay drafts the payment note from tone-aware templates and generates a SEP-7 payment request — destination, amount, invoice memo and message — as a QR code and shareable `web+stellar:pay` link any Stellar wallet can open pre-filled.

**It works, verifiably:** the demo runs fully on Stellar testnet. It generates and Friendbot-funds a fresh keypair in the browser, then the "Pay it now" button signs and submits a real testnet payment through Horizon — inspectable on Stellar Expert (see the transaction link above). No backend, no build step, zero keys to configure.

**Why Stellar:** SEP-7 is Stellar's native standard for payment requests; seconds-fast, sub-cent transfers make it right for freelancer invoices, and the same flow extends to USDC on mainnet with a wallet like Freighter.

**Honest AI note:** the demo note writer uses local tone-aware templates, not an LLM (zero-key, never breaks, tones: friendly / professional / firm / funny). The interface is built so an LLM can drop in behind the same function.

**Next:** mainnet USDC + Freighter wallet-connect, LLM notes (incl. Hinglish), memo-watching auto-paid detection, and a shareable hosted invoice page.

## Evidence

- Live demo: https://the-cybergenius.github.io/orbitpay-ai/
- DoraHacks submission: https://dorahacks.io/build/56863
- Demo video: https://youtu.be/mswnmoWAtMg
- Testnet transaction on Stellar Expert: https://stellar.expert/explorer/testnet/tx/c1dc02d4c44890a1cc0b58cf81158cc6ca631f7bace19eb56b8a379e271bd3db
