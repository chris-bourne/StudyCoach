# SoloStudy Ledger

SoloStudy Ledger is a personal-study dashboard built by a solo dev to document daily learning patterns, flag cognitive bottlenecks, and celebrate moments of curiosity. The interface is inspired by personal analytics dashboards and a hint of web3 accountability: it keeps a ledger of actions, a trustless "study wallet" for redeeming focused time slots, and a conversational coach for gentle reminders.

## Core pillars
- **Learning Ledger** records every session, topic, and spark of insight so the developer can later revisit why something clicked.
- **Practice Explorer** surfaces practice prompts, challenge prompts, and cheat sheets generated from module metadata.
- **Study Wallet** mimics a web3 streak tracker by letting the solo dev mint focus credits and spend them on fun rewards.
- **Signal Alerts** provide web2-style notifications when a habit slips, with annotations about mood and energy.
- **Coach Console** is a playful voice that summarizes wins and encourages next steps, powered by lightweight heuristics.

## Stack
This starter is purely static: vanilla HTML/CSS, a lightweight JS dashboard with modular data shims, and a small helper script for generating sample reports. Future iterations will ship more experiments on ai-assisted study sessions, adaptive spaced repetition, and even wallet notifications for milestones.

## Workflow
1. Log study blocks with names, durations, and tags.
2. Spread tags across modules (web2 habits, tooling, community, web3 capability, AI experiments).
3. Redeem Study Wallet credits when hitting weekly goals.
4. Let the Coach Console send gentle nudges via a preference file.
