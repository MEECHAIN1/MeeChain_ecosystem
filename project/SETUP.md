# 🛠️ MeeChain Platform - Setup Guide

Complete guide to configure and deploy the MeeChain MCB token claim platform.

---

## 📋 Table of Contents

1. [Quick Start](#quick-start)
2. [Configuration](#configuration)
3. [Discord Integration](#discord-integration)
4. [Firebase Integration](#firebase-integration)
5. [Smart Contract Setup](#smart-contract-setup)
6. [Testing](#testing)
7. [Deployment](#deployment)
8. [Troubleshooting](#troubleshooting)

---

## 🚀 Quick Start

### Prerequisites

✅ **Required:**
- MetaMask browser extension installed
- BNB in wallet for gas fees (for real claims)
- Modern web browser (Chrome, Firefox, Brave, Edge)

✅ **Optional:**
- Discord webhook URL (for notifications)
- Firebase project (for data logging)
- Your own domain (for deployment)

### Basic Setup

1. **Download/Clone the project**
   ```bash
   git clone https://github.com/yourrepo/meechain-platform.git
   cd meechain-platform
   ```

2. **Open in browser**
   ```bash
   # Option 1: Direct open
   # Just double-click index.html
   
   # Option 2: Local server (recommended)
   python -m http.server 8000
   # Open http://localhost:8000
   ```

3. **Test basic functionality**
   - Click "Connect Wallet"
   - Approve MetaMask connection
   - Platform should auto-switch to BNB Chain
   - Your MCB balance should load

---

## ⚙️ Configuration

### Main Configuration File: `js/config.js`

Open `js/config.js` and customize these settings:

### 1️⃣ Discord Settings

```javascript
discord: {
    // Add your Discord webhook URL here
    webhookUrl: 'https://discord.com/api/webhooks/YOUR_WEBHOOK_ID/YOUR_WEBHOOK_TOKEN',
    
    // Your Discord server invite link
    serverInviteUrl: 'https://discord.gg/your-server',
    
    // Enable Discord notifications
    enabled: true  // Change to true
}
```

### 2️⃣ Claim Settings

```javascript
claim: {
    // How many MCB tokens per claim
    defaultAmount: 100,
    
    // Minimum and maximum claim amounts
    minAmount: 1,
    maxAmount: 1000,
    
    // Cooldown between claims (milliseconds)
    // 0 = no cooldown
    // 86400000 = 24 hours
    cooldownPeriod: 0,
    
    // Max claims per wallet (0 = unlimited)
    maxClaimsPerWallet: 0
}
```

### 3️⃣ Firebase Settings (Optional)

```javascript
firebase: {
    config: {
        apiKey: "AIzaSy...",
        authDomain: "your-project.firebaseapp.com",
        projectId: "your-project-id",
        storageBucket: "your-project.appspot.com",
        messagingSenderId: "123456789",
        appId: "1:123456789:web:abc123"
    },
    enabled: true,  // Change to true
    
    collections: {
        claims: 'claims',
        users: 'users',
        activities: 'activities'
    }
}
```

### 4️⃣ Feature Flags

```javascript
features: {
    // Enable real blockchain transactions
    enableBlockchainClaims: true,
    
    // Enable Discord notifications
    enableDiscordNotifications: true,  // After adding webhook
    
    // Enable Firebase logging
    enableFirebaseLogging: false,  // After Firebase setup
    
    // Enable NFT gating (requires NFT contract)
    enableNFTGating: false,
    
    // Enable referral system
    enableReferrals: false
}
```

---

## 💬 Discord Integration

### Step 1: Create Discord Webhook

1. **Open Discord** and go to your server
2. Go to **Server Settings** → **Integrations**
3. Click **Webhooks** → **New Webhook**
4. **Name** your webhook (e.g., "MeeChain Bot")
5. **Select channel** where notifications will be sent
6. Click **Copy Webhook URL**

### Step 2: Add Webhook to Config

1. Open `js/config.js`
2. Paste webhook URL:
   ```javascript
   discord: {
       webhookUrl: 'https://discord.com/api/webhooks/1234567890/abcdefgh-ijklmnop',
       enabled: true
   }
   ```

### Step 3: Test Notification

1. Open the platform in browser
2. Connect MetaMask
3. Click "Claim MCB"
4. Complete the transaction
5. Check your Discord channel for notification! 🎉

### Discord Notification Example

```
🎉 MCB Tokens Claimed!
A user has successfully claimed MCB tokens

💰 Amount: 100 MCB
👤 Wallet: 0x1234...5678
🔗 Transaction: View on BscScan

MeeChain Platform • Today at 12:34 PM
```

---

## 🔥 Firebase Integration

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **Add Project**
3. Enter project name: "meechain-platform"
4. Follow setup wizard

### Step 2: Enable Firestore

1. In Firebase Console, go to **Firestore Database**
2. Click **Create Database**
3. Start in **test mode** (for development)
4. Choose location closest to your users

### Step 3: Get Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll to **Your apps**
3. Click **Web app** (</> icon)
4. Register app with nickname: "MeeChain Web"
5. Copy the `firebaseConfig` object

### Step 4: Add to config.js

```javascript
firebase: {
    config: {
        apiKey: "AIzaSyB...",  // Paste your values here
        authDomain: "meechain-platform.firebaseapp.com",
        projectId: "meechain-platform",
        storageBucket: "meechain-platform.appspot.com",
        messagingSenderId: "123456789012",
        appId: "1:123456789012:web:abc123def456"
    },
    enabled: true,
    collections: {
        claims: 'claims',
        users: 'users',
        activities: 'activities'
    }
}
```

### Step 5: Firestore Rules (Security)

In Firebase Console → Firestore Database → Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write for claims
    match /claims/{claimId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Allow read for users
    match /users/{userId} {
      allow read: if true;
      allow write: if request.auth.uid == userId;
    }
    
    // Allow read for activities
    match /activities/{activityId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

---

## 🔐 Smart Contract Setup

### Current Setup (Read-Only)

✅ The platform is already configured to:
- Read MCB token balance
- Display wallet info
- Auto-switch to BNB Chain

### Contract Information

```javascript
// MCB Token on BNB Chain
Contract: 0x8Da6Eb1cd5c0C8cf84bD522AB7c11747DB1128C9
Network: BNB Smart Chain (56)
Standard: ERC-20 + Mintable

// Current Implementation
- balanceOf(address) ✅ Working
- decimals() ✅ Working
- symbol() ✅ Working
- mint(address, uint256) ✅ Implemented
```

### Testing Mint Function

**⚠️ IMPORTANT:** The `mint()` function requires:

1. **Permission Check:**
   - Only contract owner or authorized addresses can mint
   - Make sure your wallet has minting permission

2. **Gas Fees:**
   - Have BNB in wallet for gas (~0.0005 BNB per transaction)

3. **Network:**
   - Must be on BNB Chain (56)

### If Mint Fails

**Common errors and solutions:**

```
❌ "execution reverted: Ownable: caller is not the owner"
→ Solution: Only contract owner can mint. Contact contract deployer.

❌ "insufficient funds for gas"
→ Solution: Add BNB to your wallet.

❌ "wrong network"
→ Solution: Switch to BNB Chain in MetaMask.

❌ "user rejected transaction"
→ Solution: Approve the transaction in MetaMask.
```

### Alternative: Backend Minting

If direct minting is restricted, implement backend verification:

1. User clicks "Claim"
2. Frontend sends request to your backend
3. Backend verifies eligibility
4. Backend calls mint with authorized wallet
5. User receives tokens

---

## 🧪 Testing

### 1. Test Wallet Connection

```bash
# Open browser console (F12)
# You should see:
✅ MetaMask is installed
✅ Switched to BNB Chain
✅ Connected wallet: 0x...
MCB Balance: XXX.XX
✅ Web3 Integration Ready
```

### 2. Test Claim Flow (Simulated)

If mint function is restricted:
1. The platform will simulate the claim
2. UI updates will work
3. No real blockchain transaction

### 3. Test Claim Flow (Real)

If you have minting permission:
1. Click "Claim MCB Now"
2. MetaMask popup appears
3. Review gas fees
4. Click "Confirm"
5. Wait for confirmation
6. Success modal appears with tx hash
7. Balance updates
8. Discord notification sent (if configured)

### 4. Test Multi-language

1. Click language selector (🇬🇧 EN / 🇹🇭 TH)
2. Entire page should update
3. Preference saved in localStorage

### 5. Test Responsive Design

- Open on mobile device
- Try different screen sizes
- All features should work

---

## 🚀 Deployment

### Option 1: GitHub Pages (Free)

1. Push code to GitHub repository
2. Go to repository **Settings** → **Pages**
3. Select branch: `main`
4. Select folder: `/ (root)`
5. Click **Save**
6. Your site will be live at: `https://username.github.io/repository-name`

### Option 2: Netlify (Free)

1. Go to [netlify.com](https://www.netlify.com)
2. Click **Add new site** → **Import existing project**
3. Connect to GitHub
4. Select repository
5. Deploy!
6. Site live at: `https://random-name.netlify.app`

### Option 3: Vercel (Free)

1. Go to [vercel.com](https://vercel.com)
2. Click **Import Project**
3. Import from GitHub
4. Deploy!
5. Site live at: `https://project-name.vercel.app`

### Option 4: Custom Domain

After deploying to above platforms:
1. Buy domain (e.g., meechain.com)
2. Add custom domain in platform settings
3. Update DNS records
4. Done!

---

## 🐛 Troubleshooting

### MetaMask Not Detected

```
Problem: "Please install MetaMask" alert
Solution:
1. Install MetaMask extension
2. Refresh page
3. Make sure extension is enabled
```

### Wrong Network

```
Problem: "Please switch to BNB Chain" message
Solution:
1. Platform should auto-prompt to switch
2. Click "Switch Network" in MetaMask
3. If BNB Chain not in wallet, platform will add it
```

### Transaction Fails

```
Problem: Mint transaction rejected
Solutions:
1. Check if you have BNB for gas
2. Check if you have minting permission
3. Check console for error details (F12)
4. Try increasing gas limit in MetaMask
```

### Balance Not Updating

```
Problem: MCB balance shows 0 or incorrect
Solutions:
1. Refresh page
2. Disconnect and reconnect wallet
3. Check if on correct network (BNB Chain 56)
4. Verify contract address is correct
5. Check console for errors
```

### Discord Not Working

```
Problem: No notifications in Discord
Solutions:
1. Check webhook URL is correct in config.js
2. Check discord.enabled is true
3. Check channel permissions
4. Test webhook with curl:
   curl -X POST YOUR_WEBHOOK_URL \
     -H "Content-Type: application/json" \
     -d '{"content": "Test message"}'
```

### Firebase Not Working

```
Problem: Data not saving
Solutions:
1. Check Firebase config is correct
2. Check firebase.enabled is true
3. Check Firestore rules allow writes
4. Check browser console for errors
```

---

## 📱 Console Commands

Useful commands for debugging (browser console F12):

```javascript
// Check Web3 state
Web3Integration.state

// Check app state
AppState

// Check config
PlatformConfig

// Test mint manually
Web3Integration.mintMCB(100)

// Get current balance
Web3Integration.getMCBBalance('YOUR_ADDRESS')

// Test Discord notification
Web3Integration.sendDiscordNotification({
    walletAddress: '0x1234...',
    amount: '100',
    txHash: '0xabc...',
    type: 'claim_success'
})
```

---

## 🎯 Next Steps

After basic setup is complete:

1. ✅ Test all features locally
2. ✅ Configure Discord webhook
3. ✅ (Optional) Setup Firebase
4. ✅ Deploy to hosting platform
5. ✅ Share with community!

---

## 📞 Support

Need help? 

- **GitHub Issues**: Report bugs
- **Discord**: Join community for support
- **Documentation**: Read full README.md

---

## 🎉 Success Checklist

Before going live, verify:

- [ ] MetaMask connects successfully
- [ ] Auto-switches to BNB Chain
- [ ] MCB balance loads correctly
- [ ] Claim button works (simulated or real)
- [ ] Discord notifications working (if enabled)
- [ ] Multi-language switching works
- [ ] Mobile responsive
- [ ] Tested on multiple browsers
- [ ] README updated with your info
- [ ] Deployed to hosting

---

**Ready to launch! 🚀**

*Last updated: February 2026*
