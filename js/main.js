// ===== Global State Management =====
const AppState = {
    userBalance: 0,
    availableClaim: 100,
    totalClaimed: 12450,
    activeUsers: 287,
    totalRewards: 54820,
    isWalletConnected: false,
    walletAddress: null,
    activities: [],
    contributors: [],
    notifications: [],
    claimInProgress: false
};

// ===== Utility Functions =====
const Utils = {
    // Format numbers with commas
    formatNumber: (num) => {
        return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    },

    // Generate random wallet address
    generateWalletAddress: () => {
        const chars = '0123456789abcdef';
        let address = '0x';
        for (let i = 0; i < 40; i++) {
            address += chars[Math.floor(Math.random() * chars.length)];
        }
        return address;
    },

    // Shorten wallet address
    shortenAddress: (address) => {
        if (!address) return '';
        return `${address.slice(0, 6)}...${address.slice(-4)}`;
    },

    // Get time ago format
    timeAgo: (timestamp) => {
        const seconds = Math.floor((Date.now() - timestamp) / 1000);
        if (seconds < 60) return 'Just now';
        const minutes = Math.floor(seconds / 60);
        if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
        const days = Math.floor(hours / 24);
        return `${days} day${days > 1 ? 's' : ''} ago`;
    }
};

// ===== DOM Elements =====
const Elements = {
    // Buttons
    connectWalletBtn: document.getElementById('connectWallet'),
    claimBtn: document.getElementById('claimBtn'),
    fabNotification: document.getElementById('fabNotification'),
    closeNotifications: document.getElementById('closeNotifications'),
    closeSuccessModal: document.getElementById('closeSuccessModal'),

    // Display elements
    userBalance: document.getElementById('userBalance'),
    availableClaim: document.getElementById('availableClaim'),
    totalClaimed: document.getElementById('totalClaimed'),
    activeUsers: document.getElementById('activeUsers'),
    totalRewards: document.getElementById('totalRewards'),
    claimStatus: document.getElementById('claimStatus'),

    // Containers
    activityTimeline: document.getElementById('activityTimeline'),
    contributorsGrid: document.getElementById('contributorsGrid'),
    notificationList: document.getElementById('notificationList'),
    notificationPanel: document.getElementById('notificationPanel'),
    notificationBadge: document.getElementById('notificationBadge'),

    // Modals and overlays
    loadingOverlay: document.getElementById('loadingOverlay'),
    successModal: document.getElementById('successModal'),
    claimedAmount: document.getElementById('claimedAmount'),
    newBalance: document.getElementById('newBalance')
};

// ===== UI Update Functions =====
const UI = {
    // Update all display values
    updateDisplay: () => {
        Elements.userBalance.textContent = Utils.formatNumber(AppState.userBalance);
        Elements.availableClaim.textContent = Utils.formatNumber(AppState.availableClaim);
        Elements.totalClaimed.textContent = Utils.formatNumber(AppState.totalClaimed);
        Elements.activeUsers.textContent = AppState.activeUsers.toLocaleString();
        Elements.totalRewards.textContent = Utils.formatNumber(AppState.totalRewards);
    },

    // Update wallet connection status
    updateWalletStatus: () => {
        if (AppState.isWalletConnected) {
            Elements.connectWalletBtn.innerHTML = `
                <i class="fas fa-wallet"></i>
                ${Utils.shortenAddress(AppState.walletAddress)}
            `;
            Elements.connectWalletBtn.style.background = 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)';
        } else {
            Elements.connectWalletBtn.innerHTML = `
                <i class="fas fa-wallet"></i>
                Connect Wallet
            `;
        }
    },

    // Update claim status badge
    updateClaimStatus: (status, message) => {
        const statusColors = {
            ready: { bg: 'rgba(34, 197, 94, 0.1)', border: 'rgba(34, 197, 94, 0.3)', color: '#22c55e' },
            processing: { bg: 'rgba(59, 130, 246, 0.1)', border: 'rgba(59, 130, 246, 0.3)', color: '#3b82f6' },
            success: { bg: 'rgba(34, 197, 94, 0.1)', border: 'rgba(34, 197, 94, 0.3)', color: '#22c55e' },
            error: { bg: 'rgba(239, 68, 68, 0.1)', border: 'rgba(239, 68, 68, 0.3)', color: '#ef4444' }
        };

        const style = statusColors[status] || statusColors.ready;
        Elements.claimStatus.style.background = style.bg;
        Elements.claimStatus.style.borderColor = style.border;
        Elements.claimStatus.style.color = style.color;
        Elements.claimStatus.querySelector('span').textContent = message;
    },

    // Show/hide loading overlay
    toggleLoading: (show) => {
        if (show) {
            Elements.loadingOverlay.classList.add('active');
        } else {
            Elements.loadingOverlay.classList.remove('active');
        }
    },

    // Show success modal
    showSuccessModal: (amount, newBalance) => {
        Elements.claimedAmount.textContent = `${Utils.formatNumber(amount)} MEE`;
        Elements.newBalance.textContent = `${Utils.formatNumber(newBalance)} MEE`;
        Elements.successModal.classList.add('active');
    },

    // Hide success modal
    hideSuccessModal: () => {
        Elements.successModal.classList.remove('active');
    },

    // Add activity to timeline
    addActivity: (activity) => {
        const activityElement = document.createElement('div');
        activityElement.className = 'timeline-item';
        activityElement.innerHTML = `
            <div class="timeline-icon">
                <i class="${activity.icon}"></i>
            </div>
            <div class="timeline-content">
                <h4>${activity.title}</h4>
                <p>${activity.description}</p>
                <span class="timeline-time">${Utils.timeAgo(activity.timestamp)}</span>
            </div>
        `;
        Elements.activityTimeline.insertBefore(activityElement, Elements.activityTimeline.firstChild);
    },

    // Add contributor
    addContributor: (contributor) => {
        const contributorElement = document.createElement('div');
        contributorElement.className = 'contributor-card';
        contributorElement.innerHTML = `
            <div class="contributor-avatar">
                <i class="fas ${contributor.avatar}"></i>
            </div>
            <div class="contributor-info">
                <h4>${contributor.name}</h4>
                <p class="contributor-address">${Utils.shortenAddress(contributor.address)}</p>
                <div class="contributor-stats">
                    <span><i class="fas fa-coins"></i> ${Utils.formatNumber(contributor.claimed)} MEE</span>
                    <span><i class="fas fa-clock"></i> ${Utils.timeAgo(contributor.lastClaim)}</span>
                </div>
            </div>
        `;
        Elements.contributorsGrid.appendChild(contributorElement);
    },

    // Update contributors grid
    updateContributors: () => {
        Elements.contributorsGrid.innerHTML = '';
        AppState.contributors.forEach(contributor => {
            UI.addContributor(contributor);
        });
    },

    // Add notification
    addNotification: (notification) => {
        const notificationElement = document.createElement('div');
        notificationElement.className = 'notification-item';
        notificationElement.innerHTML = `
            <h5>${notification.title}</h5>
            <p>${notification.message}</p>
            <span style="font-size: 0.75rem; color: var(--text-muted);">${Utils.timeAgo(notification.timestamp)}</span>
        `;
        Elements.notificationList.insertBefore(notificationElement, Elements.notificationList.firstChild);

        // Update badge
        AppState.notifications.push(notification);
        Elements.notificationBadge.textContent = AppState.notifications.length;
    },

    // Toggle notification panel
    toggleNotificationPanel: () => {
        Elements.notificationPanel.classList.toggle('active');
    },

    // Animate flow step
    animateFlowStep: (stepNumber, active) => {
        const steps = document.querySelectorAll('.flow-step');
        if (steps[stepNumber - 1]) {
            if (active) {
                steps[stepNumber - 1].classList.add('active');
                steps[stepNumber - 1].querySelector('.step-status').textContent = 'Processing';
            } else {
                steps[stepNumber - 1].classList.remove('active');
                steps[stepNumber - 1].querySelector('.step-status').textContent = 'Completed';
            }
        }
    },

    // Reset flow animation
    resetFlowAnimation: () => {
        const steps = document.querySelectorAll('.flow-step');
        steps.forEach((step, index) => {
            step.classList.remove('active');
            const statusElement = step.querySelector('.step-status');
            if (index === 0) {
                statusElement.textContent = 'Active';
            } else {
                statusElement.textContent = 'Idle';
            }
        });
    }
};

// ===== Wallet Functions =====
const Wallet = {
    connect: async () => {
        UI.updateClaimStatus('processing', 'Connecting Wallet...');
        UI.toggleLoading(true);

        // Simulate wallet connection
        await new Promise(resolve => setTimeout(resolve, 1500));

        AppState.isWalletConnected = true;
        AppState.walletAddress = Utils.generateWalletAddress();

        UI.toggleLoading(false);
        UI.updateWalletStatus();
        UI.updateClaimStatus('ready', 'Ready to Claim');

        // Add activity
        UI.addActivity({
            icon: 'fas fa-wallet',
            title: 'Wallet Connected',
            description: `Connected wallet: ${Utils.shortenAddress(AppState.walletAddress)}`,
            timestamp: Date.now()
        });

        // Add notification
        UI.addNotification({
            title: '🔗 Wallet Connected',
            message: `Successfully connected ${Utils.shortenAddress(AppState.walletAddress)}`,
            timestamp: Date.now()
        });
    }
};

// ===== Claim Functions =====
const Claim = {
    execute: async () => {
        // Check if wallet is connected
        if (!AppState.isWalletConnected) {
            alert('Please connect your wallet first!');
            return;
        }

        // Check if claim is already in progress
        if (AppState.claimInProgress) {
            return;
        }

        // Check if available claim is > 0
        if (AppState.availableClaim <= 0) {
            alert('No tokens available to claim!');
            return;
        }

        AppState.claimInProgress = true;
        UI.updateClaimStatus('processing', 'Processing Claim...');
        UI.toggleLoading(true);

        try {
            // Check if Web3 Integration is available
            if (window.Web3Integration && window.Web3Integration.mintMCB) {
                // ===== REAL BLOCKCHAIN CLAIM =====
                console.log('🚀 Starting REAL blockchain claim...');
                
                // Step 1: Frontend - Button Click
                UI.animateFlowStep(1, true);
                await new Promise(resolve => setTimeout(resolve, 500));
                UI.animateFlowStep(1, false);

                // Step 2: Backend - Verification (simulated for now)
                UI.animateFlowStep(2, true);
                UI.updateClaimStatus('processing', 'Verifying eligibility...');
                await new Promise(resolve => setTimeout(resolve, 800));
                UI.animateFlowStep(2, false);

                // Step 3: T2P Engine - Mint MCB (REAL TRANSACTION)
                UI.animateFlowStep(3, true);
                UI.updateClaimStatus('processing', 'Calling mint function...');
                
                const claimAmount = AppState.availableClaim;
                const result = await window.Web3Integration.mintMCB(claimAmount);
                
                if (!result.success) {
                    throw new Error(result.error);
                }

                console.log('✅ Mint successful:', result.txHash);
                UI.animateFlowStep(3, false);

                // Step 4: Firestore - Update Balance
                UI.animateFlowStep(4, true);
                UI.updateClaimStatus('processing', 'Updating records...');
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                // Update local state
                AppState.userBalance += claimAmount;
                AppState.totalClaimed += claimAmount;
                AppState.totalRewards += claimAmount;
                AppState.availableClaim = 0;
                
                UI.animateFlowStep(4, false);

                // Step 5: Discord - Notification
                UI.animateFlowStep(5, true);
                UI.updateClaimStatus('processing', 'Sending notifications...');
                await new Promise(resolve => setTimeout(resolve, 800));
                UI.animateFlowStep(5, false);

                // Update UI
                UI.updateDisplay();
                UI.toggleLoading(false);
                UI.updateClaimStatus('success', 'Claim Successful!');

                // Show success modal with transaction hash
                UI.showSuccessModal(claimAmount, AppState.userBalance);
                document.getElementById('claimedAmount').innerHTML = `
                    ${Utils.formatNumber(claimAmount)} MCB
                    <br><small style="font-size: 0.8rem; opacity: 0.7;">
                        Tx: <a href="https://bscscan.com/tx/${result.txHash}" target="_blank" style="color: #8b5cf6;">
                            ${result.txHash.slice(0, 10)}...
                        </a>
                    </small>
                `;

                // Add activity
                UI.addActivity({
                    icon: 'fas fa-gift',
                    title: 'MCB Tokens Claimed',
                    description: `Successfully claimed ${Utils.formatNumber(claimAmount)} MCB tokens`,
                    timestamp: Date.now()
                });

                // Add notification
                UI.addNotification({
                    title: '✅ Claim Successful',
                    message: `You have claimed ${Utils.formatNumber(claimAmount)} MCB tokens!\nTx: ${result.txHash.slice(0, 10)}...`,
                    timestamp: Date.now()
                });

                // Log to Firebase (if enabled)
                if (window.FirebaseIntegration && window.ConfigHelper.isFirebaseEnabled()) {
                    // Log claim transaction
                    window.FirebaseIntegration.logClaim({
                        walletAddress: AppState.walletAddress,
                        amount: claimAmount,
                        txHash: result.txHash,
                        status: 'success',
                        blockNumber: result.receipt.blockNumber,
                        gasUsed: result.receipt.gasUsed.toString()
                    });

                    // Update user record
                    window.FirebaseIntegration.updateUser({
                        walletAddress: AppState.walletAddress,
                        claimedAmount: claimAmount
                    });

                    // Log activity
                    window.FirebaseIntegration.logActivity({
                        walletAddress: AppState.walletAddress,
                        type: 'claim',
                        description: `Claimed ${claimAmount} MCB tokens`,
                        metadata: {
                            txHash: result.txHash,
                            amount: claimAmount
                        }
                    });
                }

                // Update contributor
                const existingContributor = AppState.contributors.find(c => c.address === AppState.walletAddress);
                if (!existingContributor) {
                    const newContributor = {
                        name: `User ${AppState.contributors.length + 1}`,
                        address: AppState.walletAddress,
                        avatar: 'fa-user-astronaut',
                        claimed: claimAmount,
                        lastClaim: Date.now()
                    };
                    AppState.contributors.unshift(newContributor);
                    UI.updateContributors();
                } else {
                    existingContributor.claimed += claimAmount;
                    existingContributor.lastClaim = Date.now();
                    UI.updateContributors();
                }

                // Reset flow animation after 2 seconds
                setTimeout(() => {
                    UI.resetFlowAnimation();
                    UI.updateClaimStatus('ready', 'Ready to Claim');
                }, 2000);

            } else {
                // ===== SIMULATED CLAIM (Fallback) =====
                console.log('⚠️ Web3 not available, using simulated claim');
                await Claim.executeSimulated();
            }

        } catch (error) {
            console.error('Claim error:', error);
            UI.toggleLoading(false);
            UI.updateClaimStatus('error', 'Claim Failed');
            
            let errorMessage = 'An error occurred during the claim process.';
            if (error.message) {
                errorMessage = error.message;
            }
            
            alert(errorMessage);
            UI.resetFlowAnimation();
        } finally {
            AppState.claimInProgress = false;
        }
    },

    // Simulated claim for testing without Web3
    executeSimulated: async () => {
            // Step 1: Frontend - Button Click
            UI.animateFlowStep(1, true);
            await new Promise(resolve => setTimeout(resolve, 800));
            UI.animateFlowStep(1, false);

            // Step 2: Backend - Verification
            UI.animateFlowStep(2, true);
            await new Promise(resolve => setTimeout(resolve, 1000));
            UI.animateFlowStep(2, false);

            // Step 3: T2P Engine - Mint MEE
            UI.animateFlowStep(3, true);
            await new Promise(resolve => setTimeout(resolve, 1200));
            UI.animateFlowStep(3, false);

            // Step 4: Firestore - Update Balance
            UI.animateFlowStep(4, true);
            const claimAmount = AppState.availableClaim;
            AppState.userBalance += claimAmount;
            AppState.totalClaimed += claimAmount;
            AppState.totalRewards += claimAmount;
            AppState.availableClaim = 0;
            await new Promise(resolve => setTimeout(resolve, 1000));
            UI.animateFlowStep(4, false);

            // Step 5: Discord - Notification
            UI.animateFlowStep(5, true);
            await new Promise(resolve => setTimeout(resolve, 800));
            UI.animateFlowStep(5, false);

            // Update UI
            UI.updateDisplay();
            UI.toggleLoading(false);
            UI.updateClaimStatus('success', 'Claim Successful!');

            // Show success modal
            UI.showSuccessModal(claimAmount, AppState.userBalance);

            // Add activity
            UI.addActivity({
                icon: 'fas fa-gift',
                title: 'MEE Tokens Claimed',
                description: `Successfully claimed ${Utils.formatNumber(claimAmount)} MEE tokens`,
                timestamp: Date.now()
            });

            // Add notification
            UI.addNotification({
                title: '✅ Claim Successful',
                message: `You have claimed ${Utils.formatNumber(claimAmount)} MEE tokens!`,
                timestamp: Date.now()
            });

            // Add contributor if not exists
            const existingContributor = AppState.contributors.find(c => c.address === AppState.walletAddress);
            if (!existingContributor) {
                const newContributor = {
                    name: `User ${AppState.contributors.length + 1}`,
                    address: AppState.walletAddress,
                    avatar: 'fa-user-astronaut',
                    claimed: claimAmount,
                    lastClaim: Date.now()
                };
                AppState.contributors.unshift(newContributor);
                UI.updateContributors();
            } else {
                existingContributor.claimed += claimAmount;
                existingContributor.lastClaim = Date.now();
                UI.updateContributors();
            }

            // Reset flow animation after 2 seconds
            setTimeout(() => {
                UI.resetFlowAnimation();
                UI.updateClaimStatus('ready', 'Ready to Claim');
            }, 2000);

        } catch (error) {
            console.error('Claim error:', error);
            UI.toggleLoading(false);
            UI.updateClaimStatus('error', 'Claim Failed');
            alert('An error occurred during the claim process. Please try again.');
        } finally {
            AppState.claimInProgress = false,
            UI.resetFlowAnimation();
         }
        }

// ===== Event Listeners =====
const initEventListeners = () => {
    // Connect wallet button - Use Web3 Integration
    Elements.connectWalletBtn.addEventListener('click', () => {
        if (window.Web3Integration) {
            window.Web3Integration.connectMetaMask();
        } else {
            Wallet.connect();
        }
    });

    // Language selector
    const languageSelector = document.getElementById('languageSelector');
    if (languageSelector) {
        languageSelector.addEventListener('change', (e) => {
            window.i18n.setLanguage(e.target.value);
        });
    }

    // Claim button
    Elements.claimBtn.addEventListener('click', Claim.execute);

    // Notification FAB
    Elements.fabNotification.addEventListener('click', UI.toggleNotificationPanel);

    // Close notifications
    Elements.closeNotifications.addEventListener('click', UI.toggleNotificationPanel);

    // Close success modal
    Elements.closeSuccessModal.addEventListener('click', UI.hideSuccessModal);

    // Close modals on outside click
    Elements.successModal.addEventListener('click', (e) => {
        if (e.target === Elements.successModal) {
            UI.hideSuccessModal();
        }
    });

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
};

// ===== Demo Data Functions =====
const initDemoData = () => {
    // Add some demo contributors
    const demoContributors = [
        { name: 'Satoshi N.', address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb1', avatar: 'fa-user-astronaut', claimed: 2500, lastClaim: Date.now() - 3600000 },
        { name: 'Vitalik B.', address: '0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045', avatar: 'fa-user-ninja', claimed: 1800, lastClaim: Date.now() - 7200000 },
        { name: 'CZ', address: '0x28C6c06298d514Db089934071355E5743bf21d60', avatar: 'fa-user-tie', claimed: 3200, lastClaim: Date.now() - 10800000 }
    ];

    AppState.contributors = demoContributors;
    UI.updateContributors();

    // Add initial notification with i18n support
    const welcomeMsg = window.i18n ? window.i18n.t('notifications.welcome.message') : 'Connect your wallet to start claiming MCB tokens!';
    const welcomeTitle = window.i18n ? window.i18n.t('notifications.welcome.title') : '🚀 Welcome to MeeChain';
    
    UI.addNotification({
        title: welcomeTitle,
        message: welcomeMsg,
        timestamp: Date.now()
    });
};

// ===== Auto Counter Animation =====
const animateCounters = () => {
    const counters = [
        { element: Elements.totalClaimed, target: AppState.totalClaimed },
        { element: Elements.activeUsers, target: AppState.activeUsers },
        { element: Elements.totalRewards, target: AppState.totalRewards }
    ];

    counters.forEach(({ element, target }) => {
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            if (element === Elements.activeUsers) {
                element.textContent = Math.floor(current).toLocaleString();
            } else {
                element.textContent = Utils.formatNumber(current);
            }
        }, 20);
    });
};

// ===== Periodic Updates =====
const startPeriodicUpdates = () => {
    // Update stats every 10 seconds
    setInterval(() => {
        AppState.totalClaimed += Math.random() * 50;
        AppState.activeUsers += Math.floor(Math.random() * 3) - 1;
        if (AppState.activeUsers < 250) AppState.activeUsers = 250;
        AppState.totalRewards += Math.random() * 30;

        // Update display without animation
        Elements.totalClaimed.textContent = Utils.formatNumber(AppState.totalClaimed);
        Elements.activeUsers.textContent = AppState.activeUsers.toLocaleString();
        Elements.totalRewards.textContent = Utils.formatNumber(AppState.totalRewards);
    }, 10000);

    // Update timeline timestamps every minute
    setInterval(() => {
        document.querySelectorAll('.timeline-time').forEach(timeElement => {
            // This would need the original timestamp stored as data attribute
            // For now, we'll skip this to avoid complications
        });
    }, 60000);
};

// ===== Initialization =====
const init = () => {
    console.log('🚀 Initializing MeeChain Platform...');

    // Initialize i18n first
    if (window.i18n) {
        window.i18n.init();
    }

    // Initialize Firebase
    if (window.FirebaseIntegration && window.ConfigHelper.isFirebaseEnabled()) {
        window.FirebaseIntegration.initializeFirebase().then(success => {
            if (success) {
                console.log('✅ Firebase ready for logging');
                
                // Log platform initialization
                window.FirebaseIntegration.logActivity({
                    type: 'platform_init',
                    description: 'MeeChain platform initialized',
                    metadata: {
                        language: window.i18n.getCurrentLanguage(),
                        timestamp: Date.now()
                    }
                });
            }
        });
    }

    // Setup Web3 event listeners
    if (window.Web3Integration) {
        window.Web3Integration.setupEventListeners();
        console.log('✅ Web3 Integration Ready');
    }

    // Update initial display
    UI.updateDisplay();
    UI.updateWalletStatus();
    UI.updateClaimStatus('ready', window.i18n ? window.i18n.t('claim.statusReady') : 'Ready to Claim');

    // Initialize event listeners
    initEventListeners();

    // Initialize demo data
    initDemoData();

    // Animate counters on load
    setTimeout(animateCounters, 500);

    // Start periodic updates
    startPeriodicUpdates();

    console.log('✅ MeeChain Platform Initialized Successfully!');
};

// ===== Start Application =====
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
