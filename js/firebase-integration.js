// ===== Firebase Integration Module =====
// This module handles all Firebase/Firestore operations

// Firebase state
const FirebaseState = {
    app: null,
    db: null,
    analytics: null,
    initialized: false
};

// Initialize Firebase
const initializeFirebase = async () => {
    try {
        // Check if Firebase is enabled in config
        if (!window.PlatformConfig || !window.ConfigHelper.isFirebaseEnabled()) {
            console.log('⚠️ Firebase is not enabled in config');
            return false;
        }

        // Check if Firebase SDK is loaded
        if (typeof firebase === 'undefined') {
            console.error('❌ Firebase SDK not loaded. Add Firebase CDN scripts to index.html');
            return false;
        }

        const config = window.PlatformConfig.firebase.config;

        // Initialize Firebase
        FirebaseState.app = firebase.initializeApp(config);
        FirebaseState.db = firebase.firestore();
        
        // Initialize Analytics if enabled
        if (window.PlatformConfig.analytics.enabled) {
            FirebaseState.analytics = firebase.analytics();
        }

        FirebaseState.initialized = true;
        console.log('✅ Firebase initialized successfully');
        console.log('📊 Project:', config.projectId);
        
        return true;

    } catch (error) {
        console.error('❌ Firebase initialization failed:', error);
        return false;
    }
};

// ===== Firestore Operations =====

// Log claim transaction
const logClaim = async (claimData) => {
    if (!FirebaseState.initialized) {
        console.warn('Firebase not initialized');
        return null;
    }

    try {
        const collections = window.PlatformConfig.firebase.collections;
        const docRef = await FirebaseState.db.collection(collections.claims).add({
            walletAddress: claimData.walletAddress,
            amount: claimData.amount,
            txHash: claimData.txHash,
            timestamp: firebase.firestore.FieldValue.serverTimestamp(),
            status: claimData.status || 'success',
            blockNumber: claimData.blockNumber || null,
            gasUsed: claimData.gasUsed || null,
            network: 'BNB Chain',
            chainId: 56
        });

        console.log('✅ Claim logged to Firestore:', docRef.id);
        return docRef.id;

    } catch (error) {
        console.error('❌ Error logging claim:', error);
        return null;
    }
};

// Log user activity
const logActivity = async (activityData) => {
    if (!FirebaseState.initialized) return null;

    try {
        const collections = window.PlatformConfig.firebase.collections;
        const docRef = await FirebaseState.db.collection(collections.activities).add({
            walletAddress: activityData.walletAddress || null,
            type: activityData.type,
            description: activityData.description,
            timestamp: firebase.firestore.FieldValue.serverTimestamp(),
            metadata: activityData.metadata || {}
        });

        console.log('✅ Activity logged:', docRef.id);
        return docRef.id;

    } catch (error) {
        console.error('❌ Error logging activity:', error);
        return null;
    }
};

// Update or create user record
const updateUser = async (userData) => {
    if (!FirebaseState.initialized) return null;

    try {
        const collections = window.PlatformConfig.firebase.collections;
        const userRef = FirebaseState.db.collection(collections.users).doc(userData.walletAddress);

        await userRef.set({
            walletAddress: userData.walletAddress,
            totalClaimed: firebase.firestore.FieldValue.increment(userData.claimedAmount || 0),
            lastClaimTime: firebase.firestore.FieldValue.serverTimestamp(),
            claimCount: firebase.firestore.FieldValue.increment(1),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });

        console.log('✅ User record updated');
        return userData.walletAddress;

    } catch (error) {
        console.error('❌ Error updating user:', error);
        return null;
    }
};

// Log mission completion
const logMission = async (missionData) => {
    if (!FirebaseState.initialized) return null;

    try {
        const collections = window.PlatformConfig.firebase.collections;
        const docRef = await FirebaseState.db.collection(collections.missions).add({
            type: missionData.type, // 'morning', 'midday', 'evening', 'weekly'
            contributor: missionData.contributor || 'anonymous',
            action: missionData.action,
            result: missionData.result,
            timestamp: firebase.firestore.FieldValue.serverTimestamp(),
            metadata: missionData.metadata || {}
        });

        console.log('✅ Mission logged:', docRef.id);
        return docRef.id;

    } catch (error) {
        console.error('❌ Error logging mission:', error);
        return null;
    }
};

// Add contributor
const addContributor = async (contributorData) => {
    if (!FirebaseState.initialized) return null;

    try {
        const collections = window.PlatformConfig.firebase.collections;
        const contributorRef = FirebaseState.db.collection(collections.contributors).doc(contributorData.walletAddress);

        await contributorRef.set({
            walletAddress: contributorData.walletAddress,
            name: contributorData.name || 'Anonymous',
            totalContributions: firebase.firestore.FieldValue.increment(1),
            badges: firebase.firestore.FieldValue.arrayUnion(...(contributorData.badges || [])),
            joinedAt: firebase.firestore.FieldValue.serverTimestamp(),
            lastActive: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });

        console.log('✅ Contributor added/updated');
        return contributorData.walletAddress;

    } catch (error) {
        console.error('❌ Error adding contributor:', error);
        return null;
    }
};

// Get user claims history
const getUserClaims = async (walletAddress, limit = 10) => {
    if (!FirebaseState.initialized) return [];

    try {
        const collections = window.PlatformConfig.firebase.collections;
        const snapshot = await FirebaseState.db
            .collection(collections.claims)
            .where('walletAddress', '==', walletAddress)
            .orderBy('timestamp', 'desc')
            .limit(limit)
            .get();

        const claims = [];
        snapshot.forEach(doc => {
            claims.push({ id: doc.id, ...doc.data() });
        });

        return claims;

    } catch (error) {
        console.error('❌ Error getting user claims:', error);
        return [];
    }
};

// Get platform statistics
const getPlatformStats = async () => {
    if (!FirebaseState.initialized) return null;

    try {
        const collections = window.PlatformConfig.firebase.collections;
        
        // Get total claims
        const claimsSnapshot = await FirebaseState.db
            .collection(collections.claims)
            .get();

        // Get total users
        const usersSnapshot = await FirebaseState.db
            .collection(collections.users)
            .get();

        // Calculate total amount claimed
        let totalAmount = 0;
        claimsSnapshot.forEach(doc => {
            totalAmount += parseFloat(doc.data().amount || 0);
        });

        return {
            totalClaims: claimsSnapshot.size,
            totalUsers: usersSnapshot.size,
            totalAmount: totalAmount
        };

    } catch (error) {
        console.error('❌ Error getting platform stats:', error);
        return null;
    }
};

// Real-time listener for claims (optional)
const listenToClaims = (callback, limit = 10) => {
    if (!FirebaseState.initialized) return null;

    try {
        const collections = window.PlatformConfig.firebase.collections;
        const unsubscribe = FirebaseState.db
            .collection(collections.claims)
            .orderBy('timestamp', 'desc')
            .limit(limit)
            .onSnapshot(snapshot => {
                const claims = [];
                snapshot.forEach(doc => {
                    claims.push({ id: doc.id, ...doc.data() });
                });
                callback(claims);
            });

        return unsubscribe;

    } catch (error) {
        console.error('❌ Error setting up claims listener:', error);
        return null;
    }
};

// Export Firebase integration
window.FirebaseIntegration = {
    state: FirebaseState,
    initializeFirebase,
    logClaim,
    logActivity,
    updateUser,
    logMission,
    addContributor,
    getUserClaims,
    getPlatformStats,
    listenToClaims
};

console.log('✅ Firebase Integration Module Loaded');
