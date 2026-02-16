import axios from 'axios';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

// Key ID and Secret should be in .env
const apiKey = process.env.COINBASE_API_KEY || "141f746f-465e-4090-86f3-feb86fe955e3";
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
    "Content-Type": "application/json"
  };

  console.log(`\n🧪 ===== COINBASE RPC TEST =====`);
  console.log(`📅 Date: ${new Date().toLocaleString()}`);
  console.log(`🔗 Calling: ${endpoint}...\n`);

  try {
    const response = await axios.get(endpoint, { headers });
    console.log("✅ Success! Response Data:");
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error("❌ API Error:");
    if (error.response) {
      console.error(JSON.stringify(error.response.data, null, 2));
    } else {
      console.error(error.message);
    }
  }
  console.log("\n" + "=".repeat(30) + "\n");
}

callRPC();
