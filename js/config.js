// ===== Platform Configuration =====
// This file contains all configurable settings for the MeeChain platform

const PlatformConfig = {
    // ===== Discord Integration =====
    discord: {
        // Discord Webhook URL for notifications
        // To enable Discord notifications, add your webhook URL below
        // Create webhook: Discord Server Settings → Integrations → Webhooks → New Webhook
        webhookUrl: '', // Example: 'https://discord.com/api/webhooks/1234567890/abcdefghijklmnopqrstuvwxyz'
        
        // Discord Server invite link
        serverInviteUrl: 'https://discord.gg/meechain',
        
        // Enable/disable Discord notifications
        enabled: false
    },

    // ===== Claim Settings =====
    claim: {
        // Default claim amount (in MCB tokens)
        defaultAmount: 100,
        
        // Minimum claim amount
        minAmount: 1,
        
        // Maximum claim amount
        maxAmount: 1000,
        
        // Claim cooldown period (in milliseconds)
        // 0 = no cooldown
        cooldownPeriod: 0, // 24 * 60 * 60 * 1000 = 24 hours
        
        // Maximum claims per wallet (0 = unlimited)
        maxClaimsPerWallet: 0
    },

    // ===== Firebase/Firestore (Optional) =====
    firebase: {
        // Firebase configuration object
        // Get this from Firebase Console → Project Settings → General → Your apps
        config: {
            apiKey: "AsVxQhK8x1O7jf5mj2hFiH2wffGOkaf6nSHPw8Gu0DlgifK-X21-2Owj8DAof89L",
            authDomain: "meechainmeebot-v1-218162-261fc.firebaseapp.com",
            projectId: "meechainmeebot-v1-218162-261fc",
            storageBucket: "meechainmeebot-v1-218162-261fc.appspot.com",
            messagingSenderId: "412472571465",
            appId: "1:412472571465:web:bbdc5c179e131b111ff198",
            measurementId: "G-CZEY486FED"
        },
        
        // Enable/disable Firebase integration
        enabled: true,
        
        // Collections
        collections: {
            claims: 'claims',
            users: 'users',
            activities: 'activities',
            missions: 'missions',
            contributors: 'contributors'
        }
    },

    // ===== UI Settings =====
    ui: {
        // Default language
        defaultLanguage: 'en', // 'en' or 'th'
        
        // Show demo data
        showDemoData: true,
        
        // Animation duration (ms)
        animationDuration: 500,
        
        // Toast notification duration (ms)
        notificationDuration: 5000
    },

    // ===== Analytics (Optional) =====
    analytics: {
        // Google Analytics tracking ID
        googleAnalyticsId: 'G-CZEY486FED',
        
        // Enable/disable analytics
        enabled: false // Set to true to enable Google Analytics
    },

    // ===== Feature Flags =====
    features: {
        // Enable real blockchain transactions
        enableBlockchainClaims: true,
        
        // Enable Discord notifications
        enableDiscordNotifications: false,
        
        // Enable Firebase logging
        enableFirebaseLogging: true, // Now enabled!
        
        // Enable NFT gating
        enableNFTGating: false,
        
        // Enable referral system
        enableReferrals: false
    },

    // ===== Contract Addresses =====
    contracts: {
        // MCB Token on BNB Chain
        mcb: '0x8Da6Eb1cd5c0C8cf84bD522AB7c11747DB1128C9',
        
        // T2P Token on MintMe Chain
        t2p: '0x318059eb1254ad209bcc0950451197333cef650c',
        
        // NFT Contract (if using NFT gating)
        nft: '0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512' // Add NFT contract address here if needed
    }
};

// ===== Helper Functions =====
const ConfigHelper = {
    // Get Discord webhook URL
    getDiscordWebhook: () => {
        return PlatformConfig.discord.enabled ? PlatformConfig.discord.webhookUrl : null;
    },

    // Check if Firebase is enabled
    isFirebaseEnabled: () => {
        return PlatformConfig.firebase.enabled && PlatformConfig.firebase.config !== null;
    },

    // Check if Discord is enabled
    isDiscordEnabled: () => {
        return PlatformConfig.discord.enabled && PlatformConfig.discord.webhookUrl !== '';
    },

    // Get claim amount
    getClaimAmount: () => {
        return PlatformConfig.claim.defaultAmount;
    },

    // Validate claim amount
    isValidClaimAmount: (amount) => {
        return amount >= PlatformConfig.claim.minAmount && 
               amount <= PlatformConfig.claim.maxAmount;
    },

    // Check if feature is enabled
    isFeatureEnabled: (featureName) => {
        return PlatformConfig.features[featureName] === true;
    }
};

// Export configuration
window.PlatformConfig = PlatformConfig;
window.ConfigHelper = ConfigHelper;

console.log('✅ Platform Configuration Loaded');
console.log('Discord:', ConfigHelper.isDiscordEnabled() ? '✅ Enabled' : '⚠️ Disabled');
console.log('Firebase:', ConfigHelper.isFirebaseEnabled() ? '✅ Enabled' : '⚠️ Disabled');
console.log('Blockchain Claims:', PlatformConfig.features.enableBlockchainClaims ? '✅ Enabled' : '⚠️ Disabled');
