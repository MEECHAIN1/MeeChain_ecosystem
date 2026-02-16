// ===== Morning Balance Check Script =====
// Check ETH + Multiple Token Balances
// Usage: node check.js

import { ethers } from "ethers";
import dotenv from "dotenv";

dotenv.config();

// Configuration
const config = {
    // RPC Configuration
    rpcUrl: process.env.RPC_URL || "https://bsc-dataseed1.binance.org",
    chainId: 56, // BNB Chain
    
    // Wallet
    privateKey: process.env.SENDER_PRIVATE_KEY,
    
    // Tokens to check
    tokens: [
        {
            name: "MCB",
            address: "0x8Da6Eb1cd5c0C8cf84bD522AB7c11747DB1128C9",
            network: "BNB Chain"
        },
        {
            name: "T2P",
            address: "0x318059eb1254ad209bcc0950451197333cef650c",
            network: "MintMe"
        }
    ]
};

// ERC20 ABI
const erc20Abi = [
    "function balanceOf(address account) view returns (uint256)",
    "function decimals() view returns (uint8)",
    "function symbol() view returns (string)",
    "function name() view returns (string)"
];

// Initialize provider and wallet
const provider = new ethers.JsonRpcProvider(config.rpcUrl);
const wallet = config.privateKey ? new ethers.Wallet(config.privateKey, provider) : null;

// Check native token balance (BNB)
async function checkNativeBalance(address) {
    try {
        const balance = await provider.getBalance(address);
        const formatted = ethers.formatEther(balance);
        
        console.log("\n💰 Native Token (BNB):");
        console.log(`   Balance: ${formatted} BNB`);
        console.log(`   Wei: ${balance.toString()}`);
        
        return {
            token: "BNB",
            balance: formatted,
            wei: balance.toString(),
            sufficient: parseFloat(formatted) > 0.001 // Min 0.001 BNB for gas
        };
    } catch (error) {
        console.error("❌ Error checking BNB balance:", error.message);
        return null;
    }
}

// Check ERC20 token balance
async function checkTokenBalance(tokenConfig, address) {
    try {
        const contract = new ethers.Contract(tokenConfig.address, erc20Abi, provider);
        
        const [balance, decimals, symbol, name] = await Promise.all([
            contract.balanceOf(address),
            contract.decimals(),
            contract.symbol(),
            contract.name()
        ]);
        
        const formatted = ethers.formatUnits(balance, decimals);
        
        console.log(`\n🪙 ${tokenConfig.name} Token:`);
        console.log(`   Name: ${name}`);
        console.log(`   Symbol: ${symbol}`);
        console.log(`   Contract: ${tokenConfig.address}`);
        console.log(`   Balance: ${formatted} ${symbol}`);
        console.log(`   Decimals: ${decimals}`);
        
        return {
            token: tokenConfig.name,
            symbol: symbol,
            name: name,
            balance: formatted,
            decimals: decimals,
            contract: tokenConfig.address
        };
    } catch (error) {
        console.error(`❌ Error checking ${tokenConfig.name}:`, error.message);
        return null;
    }
}

// Check all balances
async function checkAllBalances() {
    console.log("\n🌅 ===== MORNING BALANCE CHECK =====");
    console.log(`📅 Date: ${new Date().toLocaleString()}`);
    console.log(`🔗 Network: BNB Chain (${config.chainId})`);
    
    if (!wallet) {
        console.error("\n❌ No wallet configured. Set SENDER_PRIVATE_KEY in .env");
        return;
    }
    
    const address = wallet.address;
    console.log(`👛 Wallet: ${address}`);
    console.log("\n" + "=".repeat(50));
    
    const results = {
        timestamp: Date.now(),
        date: new Date().toISOString(),
        wallet: address,
        network: "BNB Chain",
        chainId: config.chainId,
        balances: []
    };
    
    // Check native balance
    const nativeBalance = await checkNativeBalance(address);
    if (nativeBalance) {
        results.balances.push(nativeBalance);
    }
    
    // Check token balances
    for (const token of config.tokens) {
        const tokenBalance = await checkTokenBalance(token, address);
        if (tokenBalance) {
            results.balances.push(tokenBalance);
        }
        
        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 300));
    }
    
    console.log("\n" + "=".repeat(50));
    console.log("\n📊 Summary:");
    console.log(`   Total tokens checked: ${results.balances.length}`);
    console.log(`   BNB sufficient for gas: ${nativeBalance?.sufficient ? '✅' : '❌'}`);
    
    // Save results to file
    const fs = await import('fs');
    const outputFile = `./missions/morning/balance-${Date.now()}.json`;
    fs.writeFileSync(outputFile, JSON.stringify(results, null, 2));
    console.log(`\n💾 Results saved to: ${outputFile}`);
    
    console.log("\n✅ Morning check complete! ☕️\n");
    
    return results;
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
    checkAllBalances().catch(error => {
        console.error("\n❌ Error:", error);
        process.exit(1);
    });
}

export { checkAllBalances, checkNativeBalance, checkTokenBalance };
