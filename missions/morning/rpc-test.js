import axios from 'axios';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

// Configuration
const apiKey = process.env.COINBASE_API_KEY || "c53e2a6e-c258-4603-829e-3c9dc41455c7";
const apiSecret = process.env.COINBASE_API_SECRET; 

if (!apiSecret) {
  console.log("------------------------------------------------------------------");
  console.log("⚠️  COINBASE_API_SECRET is not set in environment variables.");
  console.log("Please add it to your secrets as 'COINBASE_API_SECRET'.");
  console.log("------------------------------------------------------------------");
}

const endpoint = "https://api.coinbase.com/v2/accounts";

async function callRPC() {
  if (!apiSecret) return;

  const timestamp = Math.floor(Date.now() / 1000);
  const method = "GET";
  const requestPath = "/v2/accounts";

  const message = timestamp + method + requestPath;
  const signature = crypto.createHmac("sha256", apiSecret).update(message).digest("hex");

  const headers = {
    "CB-ACCESS-KEY": apiKey,
    "CB-ACCESS-SIGN": signature,
    "CB-ACCESS-TIMESTAMP": timestamp,
    "CB-VERSION": "2024-02-16", // Recommended to include version
    "Content-Type": "application/json"
  };

  console.log(`\n🧪 ===== COINBASE RPC TEST =====`);
  console.log(`📅 Date: ${new Date().toLocaleString()}`);
  console.log(`🔑 Key ID: ${apiKey.substring(0, 8)}...`);
  console.log(`🔗 Calling: ${endpoint}...\n`);

  try {
    const response = await axios.get(endpoint, { headers });
    console.log("✅ Success! Response Data:");
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error("❌ API Error:");
    if (error.response) {
      console.error(`Status: ${error.response.status}`);
      console.error(JSON.stringify(error.response.data, null, 2));
      
      if (error.response.status === 401) {
        console.log("\n💡 Possible causes for 401 Unauthorized:");
        console.log("1. API Secret is incorrect (ensure no spaces/hidden chars)");
        console.log("2. API Key is inactive or has incorrect permissions");
        console.log("3. IP is not whitelisted (if IP restrictions are enabled)");
      }
    } else {
      console.error(error.message);
    }
  }
  console.log("\n" + "=".repeat(30) + "\n");
}

callRPC();
