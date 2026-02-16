# MeeChain Platform - Replit Agent Guide

## Overview

MeeChain is a Web3 token claiming platform for MCB tokens on BNB Smart Chain. The project has two distinct parts:

1. **Frontend Web Platform** — A static HTML/CSS/JS website (in the root `index.html`, `css/`, `js/` directories) that allows users to connect MetaMask wallets, claim MCB tokens, view activity timelines, and see contributor leaderboards. This is the primary application.

2. **Mission Scripts** — Node.js scripts (in `missions/`) for contributor rituals like checking wallet balances and testing RPC connections.

There is also a vestigial React+Vite scaffold (`src/App.tsx`, `vite.config.js`) that appears unused — the actual application is the static HTML/JS platform, not the React app.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend (Primary Application)
- **Technology**: Vanilla HTML, CSS, and JavaScript — no frontend framework for the main platform
- **Entry Point**: `index.html` in the root directory
- **Styling**: Custom CSS in `css/style.css` with CSS custom properties for theming (dark theme with purple/blue gradients)
- **JavaScript Modules**:
  - `js/main.js` — Global state management (`AppState`), utility functions, core app logic
  - `js/web3-integration.js` — MetaMask wallet connection, BNB Chain network switching, MCB/T2P token contract interactions (balanceOf, mint), Transfer event listening
  - `js/firebase-integration.js` — Firebase/Firestore initialization and CRUD operations for claims, users, activities
  - `js/config.js` — Platform configuration (Discord webhooks, claim settings, Firebase config)
- **External CDN Dependencies**: Ethers.js v6 (Web3), Firebase SDK v9 (compat mode), Font Awesome, Google Fonts (Inter, Orbitron)
- **Multi-language**: i18n support for Thai and English with `data-i18n` attributes and localStorage persistence

### Blockchain Integration
- **Network**: BNB Smart Chain (Chain ID 56)
- **MCB Token Contract**: `0x8Da6Eb1cd5c0C8cf84bD522AB7c11747DB1128C9`
- **T2P Token Contract**: `0x318059eb1254ad209bcc0950451197333cef650c`
- **Wallet**: MetaMask browser extension (via `window.ethereum`)
- **Library**: Ethers.js v6 for all blockchain interactions
- **Features**: Auto-detect MetaMask, auto-switch to BNB Chain, read token balances, mint tokens, listen for Transfer events

### Data Storage
- **Firebase/Firestore**: Used for logging claims, tracking user profiles, recording activities, mission completions, and platform statistics
- **Firebase Project**: `meechainmeebot-v1-218162-261fc`
- **localStorage**: Used for language preferences and local state

### Mission Scripts (Node.js)
- **Location**: `missions/` directory
- **Runtime**: Node.js (ESM modules, `"type": "module"` in package.json)
- **Purpose**: Automated contributor rituals — balance checks (`missions/morning/check.js`) and API/RPC tests (`missions/morning/rpc-test.js`)
- **Dependencies**: ethers, axios, dotenv, crypto
- **Configuration**: `.env` file for private keys and API secrets
- **NPM Scripts**: `npm run morning:check`, `npm run morning:rpc`, `npm run morning:all`

### Unused React Scaffold
- Files in `src/` (App.tsx, index.tsx) and `vite.config.js` exist but are not part of the active application
- The tsconfig files reference a React+Vite setup that doesn't appear to be in use
- If building new features, determine whether to extend the static HTML platform or migrate to React

## External Dependencies

### Blockchain
- **BNB Smart Chain** — Primary blockchain network (Chain ID 56, RPC: `https://bsc-dataseed1.binance.org`)
- **MetaMask** — Browser wallet extension for user authentication and transaction signing
- **Ethers.js v6** — Blockchain interaction library (loaded via CDN in browser, npm package for scripts)

### Firebase
- **Firebase App** — Project: `meechainmeebot-v1-218162-261fc`
- **Cloud Firestore** — Document database for claims, users, activities, missions
- **Firebase Analytics** — Optional analytics tracking
- **SDK Version**: v9 compat mode loaded via CDN

### APIs
- **Coinbase API** — Used in RPC test script (`missions/morning/rpc-test.js`) for account data retrieval; requires `COINBASE_API_KEY` and `COINBASE_API_SECRET` in environment

### Optional Integrations
- **Discord Webhooks** — Rich embed notifications on token claims (webhook URL configured in `js/config.js`, currently empty)
- **BscScan** — Block explorer links for transaction verification

### CDN Resources
- Font Awesome 6.4.0 (icons)
- Google Fonts (Inter, Orbitron)
- Firebase JS SDK 9.22.0
- Ethers.js 6.10.0

### Node.js Dependencies (for mission scripts)
- `ethers` ^6.10.0
- `axios` ^1.13.5
- `dotenv` ^16.4.1
- `crypto` ^1.0.1