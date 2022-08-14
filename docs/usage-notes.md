# Workflow Notes

SoloStudy Ledger stays intentionally lightweight so logging and testing feel tolerable in the evening. This document is a loose reminder of the workflows built so far.

## Logging routine
1. Capture a session in the Learning Ledger with a name, why it mattered, and which tag cluster it belongs to (web2 utilities, ai experiments, or web3 potential). 
2. If the session felt deep, mint credits in the Study Wallet and jot down what would count as a redeemable reward.
3. Drop a short signal alert when a routine slips; this becomes the Coach Console prompt for next steps.

## Tools added
- The `src` bundle renders the dashboard and injects the ledger entries, wallet balance, and reminders.
- `data/study-templates.json` stores a handful of practice templates; the `scripts/planner.js` file demonstrates how I can spit out a weekly projection when I feel like automating planning.
- Future micro experiments will add more modules (community share, review tracker, writing board) and maybe a small backend when time allows.
