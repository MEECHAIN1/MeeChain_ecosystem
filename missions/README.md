# 🎯 MeeChain Missions System

Ritualized workflow for contributors to maintain and celebrate the MeeChain ecosystem.

## 📂 Structure

```
missions/
├── morning/          # 🌅 Morning rituals (balance checks, RPC tests)
├── midday/           # ☀️ Midday rituals (distributions, whitelists)
├── evening/          # 🌆 Evening rituals (summaries, logs)
└── weekly/           # 📅 Weekly rituals (key rotation, reviews)
```

## 🚀 Quick Start

### 1. Setup

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your credentials
nano .env
```

### 2. Run Morning Missions

```bash
# Check all balances (BNB + MCB + T2P)
npm run morning:check

# Test RPC connection
npm run morning:rpc

# Run both morning missions
npm run morning:all
```

## 🌅 Morning Missions

### Balance Check (`check.js`)
Check wallet balances for:
- Native token (BNB)
- MCB token
- T2P token
- Any additional ERC20 tokens

**Output:** JSON file with all balances + console summary

### RPC Test (`rpc-test.js`)
Test network health by:
- Connecting to RPC
- Getting latest block
- Checking gas price
- Sending tiny test transaction (0.000001 BNB)

**Output:** JSON file with test results + console report

### Badge (`badge.md`)
Template to celebrate completion:
- Fill in results
- Add notes
- Earn contributor badge! 🎖️

## 📋 Workflow

### Daily Routine

**Morning (8-10 AM)**
1. Run `npm run morning:check`
2. Run `npm run morning:rpc`
3. Fill in `badge.md` with results
4. Take screenshot (optional)
5. Commit badge to contributor log

**Midday (12-2 PM)**
1. Check whitelist
2. Run distribution script
3. Update overlay banner

**Evening (6-8 PM)**
1. Final balance check
2. Log all transactions
3. Write daily summary

**Weekly (Sunday)**
1. Rotate API keys
2. Review whitelist
3. Generate ecosystem snapshot
4. Award community badges

## 🎖️ Contributor Badges

Earn badges by completing missions:
- 🌅 **Morning Warrior** - Complete 7 morning missions
- ☀️ **Midday Master** - Distribute to 10+ contributors
- 🌆 **Evening Guardian** - 30 day summary streak
- 📅 **Weekly Wizard** - 4 weekly maintenance cycles
- 🏆 **Ritual Champion** - All badges earned!

## 📊 Results Storage

All mission results are automatically saved:
```
missions/
├── morning/
│   ├── balance-TIMESTAMP.json
│   ├── rpc-test-TIMESTAMP.json
│   └── badge.md (manual)
├── midday/
│   └── distribution-TIMESTAMP.json
└── evening/
    ├── summary-TIMESTAMP.md
    └── tx-log-TIMESTAMP.json
```

## 🔐 Security

- ✅ Keep `.env` file private (never commit)
- ✅ Use different keys for testing
- ✅ Rotate keys weekly
- ✅ Monitor for unusual activity
- ✅ Backup important keys securely

## 🎉 Celebration Protocol

After each successful mission:
1. Fill in badge template
2. Add celebration emoji
3. Share (optional) in Discord
4. Take pride in contribution! 💜

## 💡 Tips

- Run morning missions every day for consistency
- Keep badge.md updated for tracking
- Use test amounts (0.000001 BNB) for RPC tests
- Monitor gas prices before distributions
- Review logs regularly

## 🆘 Troubleshooting

**RPC connection fails:**
- Check RPC_URL in .env
- Try alternative RPC endpoint
- Verify network is BNB Chain (56)

**Balance shows 0:**
- Confirm wallet address
- Check correct network
- Verify token contract address

**Transaction fails:**
- Ensure sufficient BNB for gas
- Check gas price not too low
- Verify recipient address

## 📚 Related Documentation

- [Setup Guide](../../SETUP.md)
- [Firebase Integration](../../js/firebase-integration.js)
- [Web3 Integration](../../js/web3-integration.js)
- [Platform Config](../../js/config.js)

---

**Made with 💜 by MeeChain Contributors**

*"Every mission is a ritual. Every ritual is a celebration."*
