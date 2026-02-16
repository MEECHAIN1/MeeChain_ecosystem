# 🚀 MeeChain - MCB Token Claim Platform

![MeeChain Logo](https://www.genspark.ai/api/files/s/ylv9LOpp)

A modern, decentralized platform for claiming MCB tokens on the BNB Smart Chain. Built with Web3 principles, featuring real MetaMask integration, multi-language support, and a beautiful blockchain-inspired UI.

---

## 📋 Table of Contents

- [Overview](#overview)
- [✨ New Features](#-new-features-phase-1-completed)
- [System Architecture](#system-architecture)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [How to Use](#how-to-use)
- [Smart Contract Integration](#smart-contract-integration)
- [Multi-language Support](#multi-language-support)
- [Future Enhancements](#future-enhancements)
- [Contributing](#contributing)

---

## 🌟 Overview

MeeChain is a decentralized token distribution platform that allows users to claim MCB tokens through a streamlined process on BNB Smart Chain. The platform features real MetaMask wallet integration, automatic network switching, token balance checking, and full internationalization support.

**Current Status:** ✅ **Phase 3 Complete** - MetaMask + Multi-language + Firebase Integration

---

## ✨ Features (Phase 3 Completed)

### 🔐 Real Web3 Integration

✅ **MetaMask Connection**
- Real wallet connection via MetaMask extension
- Automatic detection of MetaMask installation
- Wallet address display and management
- Account change detection

✅ **BNB Smart Chain Support**
- Automatic network detection
- Auto-switch to BNB Chain (Chain ID: 56)
- Add BNB Chain if not in wallet
- Network change detection

✅ **Token Balance Checking**
- Read MCB Token balance from blockchain
- Contract Address: `0x8Da6Eb1cd5c0C8cf84bD522AB7c11747DB1128C9`
- Real-time balance updates
- Display balance with proper decimals

✅ **T2P Token Support**
- Read T2P (MintMe) Token balance
- Contract Address: `0x318059eb1254ad209bcc0950451197333cef650c`
- Multiple token support ready

### 🌐 Multi-language Support

✅ **Thai (ภาษาไทย) & English**
- Complete UI translation
- Language switcher in navigation
- Persistent language preference (localStorage)
- All user-facing text translated

✅ **Translated Components**
- Navigation menu
- Hero section
- Claim interface
- System flow diagram
- Activity timeline
- Notifications
- Modal dialogs
- Error messages

### 🔥 Firebase Integration

✅ **Firestore Database**
- Real-time claim logging
- User profile tracking
- Activity timeline storage
- Mission completion logs
- Contributor badges

✅ **Collections**
- `claims` - All MCB claim transactions
- `users` - User profiles and statistics
- `activities` - Platform activity logs
- `missions` - Daily mission completions
- `contributors` - Community contributor data

✅ **Features**
- Auto-initialize on app start
- Real-time listeners for live updates
- Platform statistics aggregation
- User claim history
- Mission logging system

---

## 🏗️ System Architecture

```
┌─────────────┐     POST     ┌─────────────┐   mintMCB()  ┌─────────────┐
│  Frontend   │─────────────>│   Backend   │─────────────>│ T2P Engine  │
│  (MetaMask) │    /claim    │ (Verify)    │              │ (Mint MCB)  │
└─────────────┘              └─────────────┘              └─────────────┘
       │                                                           │
       │ Web3/Ethers.js                                           v
       │                                                   ┌─────────────┐
       └───────────────────────────────────────────────>  │ BNB Chain   │
                          Read Balance                    │ Smart       │
                                                          │ Contracts   │
                                                          └─────────────┘
                                                                   │
                                                                   v
┌─────────────┐              ┌─────────────┐              ┌─────────────┐
│  Discord    │<─────────────│  LiveStat   │<─────────────│  Firestore  │
│(Notification)│   MeeBot    │  (Monitor)  │              │(Update Data)│
└─────────────┘              └─────────────┘              └─────────────┘
```

### Data Flow

1. **User connects MetaMask**: Platform detects wallet and checks network
2. **Auto-switch to BNB Chain**: If not on BNB Chain (56), automatically switches
3. **Read Token Balances**: Fetch MCB and T2P balances from smart contracts
4. **User clicks Claim**: Request sent to backend for verification
5. **Smart Contract Execution**: mintMCB() function called on BNB Chain
6. **Database Update**: Firestore records the claim transaction
7. **Notification**: Discord alert sent via webhook

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic structure
- **CSS3** - Modern styling with CSS Variables
- **JavaScript (ES6+)** - Vanilla JS for core functionality
- **Ethers.js v6** - Web3 blockchain interactions
- **i18n** - Custom internationalization system

### Blockchain
- **Network**: BNB Smart Chain (Chain ID: 56)
- **RPC**: https://bsc-dataseed1.binance.org
- **Block Explorer**: https://bscscan.com

### Smart Contracts
- **MCB Token**: `0x8Da6Eb1cd5c0C8cf84bD522AB7c11747DB1128C9`
- **T2P Token**: `0x318059eb1254ad209bcc0950451197333cef650c`
- **Standard**: ERC-20 compatible

### Libraries (CDN)
```html
<!-- Ethers.js for Web3 -->
<script src="https://cdn.jsdelivr.net/npm/ethers@6.10.0/dist/ethers.umd.min.js"></script>

<!-- Font Awesome Icons -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">

<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Orbitron:wght@400;500;700;900&display=swap" rel="stylesheet">
```

---

## 📁 Project Structure

```
meechain-platform/
│
├── index.html                  # Main HTML file
├── css/
│   └── style.css              # All styles and animations
├── js/
│   ├── config.js              # Platform configuration (Firebase, Discord, etc.)
│   ├── main.js                # Core application logic
│   ├── web3-integration.js    # MetaMask & blockchain interaction
│   ├── i18n.js                # Multi-language support
│   └── firebase-integration.js # Firebase/Firestore operations
├── missions/                   # Mission workflow scripts
│   ├── morning/               # Morning ritual tasks
│   ├── midday/                # Midday distribution tasks
│   ├── evening/               # Evening summary tasks
│   └── weekly/                # Weekly maintenance tasks
└── README.md                  # Project documentation
```

### File Details

**index.html** (Updated)
- Integrated Ethers.js CDN
- Added language selector
- Updated all text with i18n attributes
- MCB token references

**css/style.css** (Updated)
- Added language selector styling
- Responsive language switcher

**js/main.js** (Updated)
- Integrated Web3 module
- i18n initialization
- Event listeners for language change

**js/web3-integration.js** (NEW - 12 KB)
- MetaMask detection and connection
- BNB Chain auto-switching
- Token balance reading (MCB, T2P)
- Event listeners for account/network changes
- ERC-20 contract interaction

**js/i18n.js** (NEW - 14 KB)
- Translation dictionaries (EN/TH)
- Language switching logic
- localStorage persistence
- Template string replacement

**js/config.js** (NEW - 5 KB)
- Platform configuration
- Firebase settings
- Discord webhook URL
- Claim parameters
- Feature flags

**js/firebase-integration.js** (NEW - 9 KB)
- Firebase initialization
- Firestore CRUD operations
- Real-time listeners
- Mission logging
- User/claim/activity tracking

**missions/** (Folder structure)
- Morning/Midday/Evening/Weekly workflows
- Balance check scripts
- Distribution automation
- Mission logging templates

---

## 🔥 Firebase Configuration

The platform is now integrated with Firebase/Firestore for real-time data management.

### Firebase Setup (Already Configured)

```javascript
// js/config.js
firebase: {
    config: {
        apiKey: "AsVxQhK8x1O7jf5mj2hFiH2wffGOkaf6nSHPw8Gu0DlgifK-X21-2Owj8DAof89L",
        authDomain: "meechainmeebot-v1-218162-261fc.firebaseapp.com",
        projectId: "meechainmeebot-v1-218162-261fc",
        storageBucket: "meechainmeebot-v1-218162-261fc.appspot.com",
        messagingSenderId: "412472571465",
        appId: "1:412472571465:web:bbdc5c179e131b111ff198",
        measurementId: "G-CZEY486FED"
    },
    enabled: true
}
```

### Firestore Collections

| Collection | Purpose | Fields |
|------------|---------|--------|
| `claims` | Track all claim transactions | walletAddress, amount, txHash, timestamp, status, blockNumber |
| `users` | User profiles and stats | walletAddress, totalClaimed, claimCount, lastClaimTime |
| `activities` | Activity timeline | walletAddress, type, description, timestamp, metadata |
| `missions` | Daily mission logs | type, contributor, action, result, timestamp |
| `contributors` | Community contributors | walletAddress, name, totalContributions, badges, joinedAt |

### Using Firebase in Your Code

```javascript
// Initialize Firebase (auto-runs on page load)
await FirebaseIntegration.initializeFirebase();

// Log a claim
await FirebaseIntegration.logClaim({
    walletAddress: '0x123...',
    amount: 100,
    txHash: '0xabc...',
    status: 'success',
    blockNumber: 12345678
});

// Log an activity
await FirebaseIntegration.logActivity({
    walletAddress: '0x123...',
    type: 'claim',
    description: 'Claimed 100 MCB tokens',
    metadata: { txHash: '0xabc...' }
});

// Log a mission
await FirebaseIntegration.logMission({
    type: 'morning',
    contributor: 'Alice',
    action: 'balance_check',
    result: { mcb: 1000, bnb: 0.5 }
});

// Get platform statistics
const stats = await FirebaseIntegration.getPlatformStats();
console.log('Total Claims:', stats.totalClaims);
console.log('Total Users:', stats.totalUsers);
console.log('Total Amount:', stats.totalAmount);

// Listen to real-time claims
const unsubscribe = FirebaseIntegration.listenToClaims((claims) => {
    console.log('Latest claims:', claims);
});
```

### Important Configuration Values

**MCB API Key** (for mission scripts):
```javascript
// Key ID: c53e2a6e-c258-4603-829e-3c9dc41455c7
const MCB_API_KEY = "n37n6oITVL5lrGiL6TT5qywx6c3cy882";

// Client RPC Endpoint
const RPC_URL = `https://mainnet.coinbase.com/v2/${MCB_API_KEY}`;
```

**Environment Variables** (for mission scripts):
```bash
# .env file
VITE_CHAIN_ID=56
VITE_TOKEN_ADDRESS=0x8Da6Eb1cd5c0C8cf84bD522AB7c11747DB1128C9
SENDER_PRIVATE_KEY=0xYourPrivateKeyHere
MCB_API_KEY=n37n6oITVL5lrGiL6TT5qywx6c3cy882
```

---

## 🎯 Missions Workflow

MeeChain includes a structured mission system for daily operations and community engagement.

### Missions Folder Structure

```
missions/
├── morning/                    # 🌅 Morning Ritual (Daily)
│   ├── check.js               # Check balances (ETH, MCB, T2P)
│   ├── rpc-test.js            # Test RPC connection
│   └── badge.md               # Morning badge template
│
├── midday/                     # ☀️ Midday Distribution (Daily)
│   ├── whitelist-check.js     # Verify IP whitelist
│   ├── distribute.js          # Token distribution
│   └── overlay.md             # Celebration overlay
│
├── evening/                    # 🌙 Evening Summary (Daily)
│   ├── final-check.js         # Post-distribution balance
│   ├── tx-log.md              # Transaction log
│   └── summary.md             # Daily summary
│
└── weekly/                     # 🗓️ Weekly Maintenance
    ├── rotate-key.js          # Rotate API keys
    ├── review-whitelist.js    # Review IP whitelist
    ├── snapshot.md            # Ecosystem snapshot
    └── community-badge.md     # Award badges/NFTs
```

### Mission Examples

**Morning Check (`missions/morning/check.js`)**
```javascript
// Check balances across multiple tokens
const { ethers } = require('ethers');

async function morningCheck() {
    const provider = new ethers.JsonRpcProvider('https://bsc-dataseed1.binance.org');
    
    // Check BNB balance
    const bnbBal = await provider.getBalance(YOUR_WALLET);
    console.log('✅ BNB Balance:', ethers.formatEther(bnbBal));
    
    // Check MCB balance
    const mcb = new ethers.Contract(MCB_ADDRESS, MCB_ABI, provider);
    const mcbBal = await mcb.balanceOf(YOUR_WALLET);
    console.log('✅ MCB Balance:', ethers.formatUnits(mcbBal, 18));
    
    // Log to Firebase
    await FirebaseIntegration.logMission({
        type: 'morning',
        contributor: 'System',
        action: 'balance_check',
        result: {
            bnb: ethers.formatEther(bnbBal),
            mcb: ethers.formatUnits(mcbBal, 18)
        }
    });
}
```

**Badge Template (`missions/morning/badge.md`)**
```markdown
# 🌅 Morning Badge - [Date]

## ✅ Mission Checklist
- [ ] Check ETH balance
- [ ] Check MCB token balance
- [ ] Test RPC connection
- [ ] Verify network status

## 📊 Results
**BNB Balance:** ___ BNB
**MCB Balance:** ___ MCB
**RPC Status:** ✅ / ❌
**Network:** BNB Chain (56)

## 🎖️ Contributor
**Name:** _______________
**Wallet:** 0x___________
**Time:** _______________

## 📝 Notes
___________________________

## 🎉 Celebration
Morning ritual completed! ☕✨
```

### Running Missions

```bash
# Morning ritual
cd missions/morning
node check.js
node rpc-test.js

# Midday distribution
cd missions/midday
node whitelist-check.js
node distribute.js

# Evening summary
cd missions/evening
node final-check.js

# Weekly maintenance
cd missions/weekly
node rotate-key.js
node review-whitelist.js
```

---

## 🚀 Getting Started

### Prerequisites
- **MetaMask Extension** - [Install here](https://metamask.io/download/)
- **Modern Browser** - Chrome, Firefox, Brave, or Edge
- **BNB in wallet** (for gas fees when claiming)

### Installation

1. **Open the project**
   ```bash
   # Simply open index.html in your browser
   # Or use a local server:
   
   python -m http.server 8000
   # Then visit: http://localhost:8000
   ```

2. **Install MetaMask** (if not already installed)
   - Visit [metamask.io](https://metamask.io/download/)
   - Add extension to your browser
   - Create or import wallet

3. **Get BNB for gas** (if claiming requires transaction)
   - Buy BNB on exchange
   - Send to your MetaMask wallet
   - Or use testnet BNB for testing

---

## 📖 How to Use

### Step 1: Connect Wallet

1. Click **"Connect Wallet"** button in top right
2. MetaMask popup will appear
3. Select account and click **"Connect"**
4. Platform will auto-detect if you're on wrong network

### Step 2: Switch to BNB Chain (Automatic)

1. If not on BNB Chain, platform will prompt to switch
2. Click **"Switch Network"** in MetaMask popup
3. If BNB Chain not added, platform will add it automatically
4. Confirm addition in MetaMask

### Step 3: View Your Balance

1. After connection, your MCB balance loads automatically
2. View in "Your Balance" section
3. "Available to Claim" shows claimable amount

### Step 4: Claim MCB Tokens

1. Click **"Claim MCB Now"** button
2. Watch the system flow animation
3. Confirm transaction in MetaMask (if required)
4. Wait for blockchain confirmation
5. Success modal appears with new balance

### Step 5: Change Language

1. Click language selector (🇬🇧 EN / 🇹🇭 TH) in navigation
2. Entire interface updates instantly
3. Preference saved to browser

---

## 🔐 Smart Contract Integration

### Current Implementation

The platform currently supports **READ-ONLY** operations:

✅ **Working Features:**
- Read MCB token balance
- Read T2P token balance
- Check token decimals
- Get token symbol/name
- Detect network/chain

### Contract ABIs

The platform uses standard ERC-20 ABI for token interactions:

```javascript
// Implemented Functions
- balanceOf(address) → uint256
- decimals() → uint8  
- symbol() → string
- name() → string
- totalSupply() → uint256
```

### What's Needed for WRITE Operations

To enable actual token claiming (minting), we need:

❓ **Required Information:**
1. **Claim Function Name** - What's it called? (`mintMCB`, `claim`, `mint`?)
2. **Function Parameters** - What does it accept?
   ```solidity
   function mintMCB() public
   function mintMCB(uint256 amount) public
   function mintMCB(address to, uint256 amount) public
   function claim(bytes signature) public
   ```
3. **Access Control** - Who can call it?
   - Public (anyone)
   - Whitelist only
   - Signature required
   - NFT holder only

4. **Contract ABI** - Send complete ABI JSON file

5. **Backend Verification** - Do we need backend signature?

### Example Integration (Once Info Provided)

```javascript
// This is placeholder - will update when contract details provided
async function claimMCB() {
    const contract = new ethers.Contract(
        MCB_ADDRESS,
        CONTRACT_ABI,
        signer
    );
    
    // Call mint function
    const tx = await contract.mintMCB(/* params */);
    await tx.wait();
    
    return tx.hash;
}
```

---

## 🌐 Multi-language Support

### Supported Languages

| Language | Code | Flag | Status |
|----------|------|------|--------|
| English | `en` | 🇬🇧 | ✅ Complete |
| Thai | `th` | 🇹🇭 | ✅ Complete |

### Adding New Languages

1. **Edit `js/i18n.js`**
2. **Add language to config:**
   ```javascript
   supportedLanguages: ['en', 'th', 'zh', 'ja']
   ```

3. **Add translation dictionary:**
   ```javascript
   zh: {
       nav: {
           dashboard: '仪表板',
           // ... more translations
       }
   }
   ```

4. **Update HTML (if needed):**
   ```html
   <option value="zh">🇨🇳 ZH</option>
   ```

### Translation Keys

All text uses hierarchical keys:
```javascript
i18n.t('nav.dashboard')           // Navigation
i18n.t('hero.title1')            // Hero section  
i18n.t('claim.statusReady')      // Claim interface
i18n.t('notifications.welcome')  // Notifications
```

With variable replacement:
```javascript
i18n.t('activity.walletConnectedDesc', {
    address: '0x1234...5678'
})
// Output: "Connected wallet: 0x1234...5678"
```

---

## 🔮 Future Enhancements

### Phase 2 - Smart Contract Write Operations

❌ **Claim Function Integration**
- Implement actual mintMCB() calling
- Transaction signing via MetaMask
- Gas estimation
- Transaction tracking
- Error handling

**Status:** ⏳ Waiting for:
- Contract ABI
- Function signatures
- Access control details

### Phase 3 - Backend Integration ✅ COMPLETED

✅ **Firebase/Firestore**
- Real-time claim logging
- User profiles
- Activity tracking
- Mission completion logs
- Contributor badges

✅ **Firestore Operations**
- `logClaim()` - Log claim transactions
- `logActivity()` - Track user activities
- `updateUser()` - Update user records
- `logMission()` - Log mission completions
- `addContributor()` - Track contributors
- `getUserClaims()` - Get claim history
- `getPlatformStats()` - Platform statistics
- `listenToClaims()` - Real-time claim listener

**Status:** ✅ Complete - Firebase fully integrated

### Phase 4 - Discord Integration

❌ **Webhook Notifications**
- Claim success alerts
- Real-time updates to Discord
- Custom embed messages

❌ **MeeBot Commands**
- !claim - Check eligibility
- !balance - View MCB balance
- !stats - Platform stats

**Status:** Need Webhook URL

### Phase 5 - NFT Access Control

❌ **NFT-Gated Claims**
- Check NFT ownership
- Verify collection membership
- Token-gated features

**Status:** Need NFT contract addresses

### Phase 6 - Advanced Features

❌ **Additional Features**
- Claim history table
- Reward multipliers
- Referral system
- Leaderboards
- Analytics dashboard

---

## 🎯 What Works Now

| Feature | Status | Notes |
|---------|--------|-------|
| MetaMask Connection | ✅ Working | Real wallet connection |
| BNB Chain Switching | ✅ Working | Auto-switch + auto-add |
| MCB Balance Reading | ✅ Working | Real blockchain data |
| T2P Balance Reading | ✅ Working | Real blockchain data |
| Multi-language (EN/TH) | ✅ Working | Full translation |
| Responsive Design | ✅ Working | All devices |
| Firebase Integration | ✅ Working | Real-time logging |
| Claim Logging | ✅ Working | Firestore logging |
| Activity Timeline | ✅ Working | Firebase + Demo |
| Contributors List | ✅ Working | Firebase + Demo |
| Mission System | ✅ Ready | Scripts prepared |
| Claim Button | ⚠️ Simulated | Needs contract ABI |
| Discord Notifications | ⚠️ UI Only | Needs webhook |

---

## 💡 Next Steps

To complete the platform, please provide:

### 🔥 High Priority

1. **Smart Contract Details**
   - Complete ABI JSON file
   - Claim function name and parameters
   - Access control mechanism
   - Example transaction on BscScan

2. **Backend API Endpoints** (if used)
   - Base URL
   - Authentication method
   - Request/response formats

3. **Firebase Configuration** (if used)
   ```javascript
   {
     apiKey: "...",
     authDomain: "...",
     projectId: "...",
     // ... etc
   }
   ```

### 🚀 Medium Priority

4. **Discord Webhook URL**
   ```
   https://discord.com/api/webhooks/[id]/[token]
   ```

5. **NFT Contract** (if access control needed)
   - Contract address
   - Required token IDs
   - Minimum balance

### 📝 Low Priority

6. **Additional Languages**
   - Which languages to add?
   - Translations provided or auto-translate?

7. **Custom Features**
   - Any specific requirements?
   - Special logic needed?

---

## 🛠️ Development

### Testing Locally

```bash
# Start local server
python -m http.server 8000

# Open browser
http://localhost:8000

# Open browser console to see logs
F12 → Console
```

### Console Logs

The platform provides detailed console logging:

```javascript
✅ MetaMask is installed
✅ Switched to BNB Chain  
✅ Connected wallet: 0x742d...bEb1
MCB Balance: 1234.56
✅ Web3 Integration Ready
✅ i18n initialized with language: en
```

### Debug Mode

Check Web3 state anytime:
```javascript
// In browser console
console.log(Web3Integration.state)
console.log(AppState)
```

---

## 🤝 Contributing

Contributions welcome! Areas that need help:

1. **Backend Development** - Node.js/Express API
2. **Smart Contract** - Solidity development
3. **Testing** - Unit tests for JS modules
4. **Translations** - Additional languages
5. **UI/UX** - Design improvements

---

## 📞 Contact & Support

- **BscScan**: [View MCB Contract](https://bscscan.com/address/0x8Da6Eb1cd5c0C8cf84bD522AB7c11747DB1128C9)
- **Network**: BNB Smart Chain (BSC)
- **Chain ID**: 56

---

## 🙏 Acknowledgments

- **Ethers.js** - Web3 library
- **MetaMask** - Wallet integration
- **BNB Chain** - Blockchain infrastructure
- **Font Awesome** - Icon library
- **Google Fonts** - Typography

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with 💜 for the MeeChain community**

*Last Updated: February 2026 - Phase 1 Complete*

---

## 🎉 Quick Start Checklist

- [ ] Install MetaMask
- [ ] Open index.html in browser
- [ ] Click "Connect Wallet"
- [ ] Approve connection in MetaMask
- [ ] Platform switches to BNB Chain automatically
- [ ] View your MCB balance
- [ ] Try changing language
- [ ] Explore the interface

**Need help?** Check the console (F12) for detailed logs.

---

## 📊 Technical Specifications

| Specification | Value |
|---------------|-------|
| **Frontend Framework** | Vanilla JavaScript |
| **Web3 Library** | Ethers.js v6.10.0 |
| **Blockchain** | BNB Smart Chain |
| **Chain ID** | 56 (0x38) |
| **Token Standard** | ERC-20 |
| **Browser Support** | Chrome, Firefox, Edge, Brave |
| **Mobile Support** | Responsive design |
| **Build Tools** | None (no bundler needed) |
| **Dependencies** | CDN only |
| **File Size** | ~60KB total |
| **Load Time** | <2 seconds |

---

**Ready to claim? Connect your wallet and join MeeChain! 🚀**
