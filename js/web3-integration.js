// ===== Web3 Configuration =====
const Web3Config = {
    // BNB Chain Configuration
    chainId: '0x38', // 56 in hex
    chainIdDecimal: 56,
    chainName: 'BNB Smart Chain',
    nativeCurrency: {
        name: 'BNB',
        symbol: 'BNB',
        decimals: 18
    },
    rpcUrls: ['https://bsc-dataseed1.binance.org'],
    blockExplorerUrls: ['https://bscscan.com'],

    // MCB Token Contract
    mcbTokenAddress: '0x8Da6Eb1cd5c0C8cf84bD522AB7c11747DB1128C9',
    
    // T2P Token Contract (MintMe)
    t2pTokenAddress: '0x318059eb1254ad209bcc0950451197333cef650c',

    // Discord Webhook URL (optional - if you have one)
    discordWebhookUrl: '', // Add your webhook URL here
    
    // MCB Contract ABI (Extended with mint function and Transfer event)
    mcbContractABI: [
        // Read functions
        {
            "constant": true,
            "inputs": [{"name": "_owner", "type": "address"}],
            "name": "balanceOf",
            "outputs": [{"name": "balance", "type": "uint256"}],
            "type": "function"
        },
        {
            "constant": true,
            "inputs": [],
            "name": "decimals",
            "outputs": [{"name": "", "type": "uint8"}],
            "type": "function"
        },
        {
            "constant": true,
            "inputs": [],
            "name": "symbol",
            "outputs": [{"name": "", "type": "string"}],
            "type": "function"
        },
        {
            "constant": true,
            "inputs": [],
            "name": "name",
            "outputs": [{"name": "", "type": "string"}],
            "type": "function"
        },
        {
            "constant": true,
            "inputs": [],
            "name": "totalSupply",
            "outputs": [{"name": "", "type": "uint256"}],
            "type": "function"
        },
        // Write function - MINT
        {
            "constant": false,
            "inputs": [
                {"name": "to", "type": "address"},
                {"name": "amount", "type": "uint256"}
            ],
            "name": "mint",
            "outputs": [{"name": "", "type": "bool"}],
            "type": "function"
        },
        // Transfer Event
        {
            "anonymous": false,
            "inputs": [
                {"indexed": true, "name": "from", "type": "address"},
                {"indexed": true, "name": "to", "type": "address"},
                {"indexed": false, "name": "value", "type": "uint256"}
            ],
            "name": "Transfer",
            "type": "event"
        }
    ],
    
    // ERC20 Standard ABI (for T2P and other tokens)
    erc20ABI: [
        {
            "constant": true,
            "inputs": [{"name": "_owner", "type": "address"}],
            "name": "balanceOf",
            "outputs": [{"name": "balance", "type": "uint256"}],
            "type": "function"
        },
        {
            "constant": true,
            "inputs": [],
            "name": "decimals",
            "outputs": [{"name": "", "type": "uint8"}],
            "type": "function"
        },
        {
            "constant": true,
            "inputs": [],
            "name": "symbol",
            "outputs": [{"name": "", "type": "string"}],
            "type": "function"
        },
        {
            "constant": true,
            "inputs": [],
            "name": "name",
            "outputs": [{"name": "", "type": "string"}],
            "type": "function"
        },
        {
            "constant": true,
            "inputs": [],
            "name": "totalSupply",
            "outputs": [{"name": "", "type": "uint256"}],
            "type": "function"
        }
    ]
};

// ===== Web3 State =====
const Web3State = {
    provider: null,
    signer: null,
    ethersProvider: null,
    mcbContract: null,
    isMetaMaskInstalled: false,
    isConnected: false,
    currentChainId: null,
    mcbBalance: '0',
    t2pBalance: '0',
    eventListeners: []
};

// ===== Web3 Detection =====
const detectMetaMask = () => {
    if (typeof window.ethereum !== 'undefined') {
        Web3State.isMetaMaskInstalled = true;
        console.log('✅ MetaMask is installed');
        return true;
    } else {
        Web3State.isMetaMaskInstalled = false;
        console.log('❌ MetaMask is not installed');
        return false;
    }
};

// ===== Network Switching =====
const switchToBNBChain = async () => {
    try {
        await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: Web3Config.chainId }]
        });
        console.log('✅ Switched to BNB Chain');
        return true;
    } catch (switchError) {
        // Chain not added, try to add it
        if (switchError.code === 4902) {
            try {
                await window.ethereum.request({
                    method: 'wallet_addEthereumChain',
                    params: [{
                        chainId: Web3Config.chainId,
                        chainName: Web3Config.chainName,
                        nativeCurrency: Web3Config.nativeCurrency,
                        rpcUrls: Web3Config.rpcUrls,
                        blockExplorerUrls: Web3Config.blockExplorerUrls
                    }]
                });
                console.log('✅ Added and switched to BNB Chain');
                return true;
            } catch (addError) {
                console.error('❌ Failed to add BNB Chain:', addError);
                return false;
            }
        }
        console.error('❌ Failed to switch network:', switchError);
        return false;
    }
};

// ===== Get Current Chain ID =====
const getCurrentChainId = async () => {
    try {
        const chainId = await window.ethereum.request({ method: 'eth_chainId' });
        Web3State.currentChainId = parseInt(chainId, 16);
        console.log('Current Chain ID:', Web3State.currentChainId);
        return Web3State.currentChainId;
    } catch (error) {
        console.error('Error getting chain ID:', error);
        return null;
    }
};

// ===== Check if on BNB Chain =====
const isOnBNBChain = async () => {
    const chainId = await getCurrentChainId();
    return chainId === Web3Config.chainIdDecimal;
};

// ===== Get Token Balance =====
const getTokenBalance = async (tokenAddress, walletAddress) => {
    try {
        if (!Web3State.ethersProvider) {
            throw new Error('Ethers provider not initialized');
        }

        const tokenContract = new ethers.Contract(
            tokenAddress,
            Web3Config.erc20ABI,
            Web3State.ethersProvider
        );

        const balance = await tokenContract.balanceOf(walletAddress);
        const decimals = await tokenContract.decimals();
        const symbol = await tokenContract.symbol();

        const formattedBalance = ethers.formatUnits(balance, decimals);
        
        console.log(`${symbol} Balance:`, formattedBalance);
        return formattedBalance;
    } catch (error) {
        console.error('Error getting token balance:', error);
        return '0';
    }
};

// ===== Get MCB Balance =====
const getMCBBalance = async (walletAddress) => {
    const balance = await getTokenBalance(Web3Config.mcbTokenAddress, walletAddress);
    Web3State.mcbBalance = balance;
    return balance;
};

// ===== Get T2P Balance =====
const getT2PBalance = async (walletAddress) => {
    const balance = await getTokenBalance(Web3Config.t2pTokenAddress, walletAddress);
    Web3State.t2pBalance = balance;
    return balance;
};

// ===== Connect MetaMask Wallet =====
const connectMetaMask = async () => {
    try {
        // Check if MetaMask is installed
        if (!detectMetaMask()) {
            alert('Please install MetaMask to use this feature!\n\nVisit: https://metamask.io');
            window.open('https://metamask.io/download/', '_blank');
            return false;
        }

        // Show loading
        UI.toggleLoading(true);
        UI.updateClaimStatus('processing', 'Connecting to MetaMask...');

        // Request account access
        const accounts = await window.ethereum.request({ 
            method: 'eth_requestAccounts' 
        });

        if (accounts.length === 0) {
            throw new Error('No accounts found');
        }

        const walletAddress = accounts[0];
        console.log('Connected wallet:', walletAddress);

        // Initialize Ethers.js provider
        Web3State.ethersProvider = new ethers.BrowserProvider(window.ethereum);
        Web3State.signer = await Web3State.ethersProvider.getSigner();

        // Initialize MCB Contract with signer
        Web3State.mcbContract = new ethers.Contract(
            Web3Config.mcbTokenAddress,
            Web3Config.mcbContractABI,
            Web3State.signer
        );

        // Setup Transfer event listener
        setupTransferEventListener(walletAddress);

        // Check current network
        const onBNBChain = await isOnBNBChain();
        
        if (!onBNBChain) {
            UI.updateClaimStatus('processing', 'Switching to BNB Chain...');
            const switched = await switchToBNBChain();
            if (!switched) {
                throw new Error('Failed to switch to BNB Chain');
            }
        }

        // Get token balances
        UI.updateClaimStatus('processing', 'Loading balances...');
        const mcbBalance = await getMCBBalance(walletAddress);
        const t2pBalance = await getT2PBalance(walletAddress);

        // Update app state
        Web3State.isConnected = true;
        AppState.isWalletConnected = true;
        AppState.walletAddress = walletAddress;
        AppState.userBalance = parseFloat(mcbBalance);
        AppState.availableClaim = 100; // Default claim amount

        // Update UI
        UI.toggleLoading(false);
        UI.updateWalletStatus();
        UI.updateClaimStatus('ready', 'Ready to Claim');
        UI.updateDisplay();

        // Update balance display to show MCB
        Elements.userBalance.textContent = Utils.formatNumber(parseFloat(mcbBalance));
        document.querySelector('#userBalance').parentElement.querySelector('.token-symbol').textContent = 'MCB';

        // Add activity
        UI.addActivity({
            icon: 'fas fa-wallet',
            title: 'Wallet Connected',
            description: `Connected to BNB Chain: ${Utils.shortenAddress(walletAddress)}`,
            timestamp: Date.now()
        });

        // Add notification
        UI.addNotification({
            title: '🔗 MetaMask Connected',
            message: `Wallet: ${Utils.shortenAddress(walletAddress)}\nMCB Balance: ${Utils.formatNumber(parseFloat(mcbBalance))}`,
            timestamp: Date.now()
        });

        // Show balance details in console
        console.log('=== Wallet Info ===');
        console.log('Address:', walletAddress);
        console.log('MCB Balance:', mcbBalance);
        console.log('T2P Balance:', t2pBalance);
        console.log('Network: BNB Chain (56)');

        return true;

    } catch (error) {
        console.error('MetaMask connection error:', error);
        UI.toggleLoading(false);
        UI.updateClaimStatus('error', 'Connection Failed');
        
        let errorMessage = 'Failed to connect wallet. ';
        if (error.code === 4001) {
            errorMessage += 'User rejected the connection.';
        } else if (error.message) {
            errorMessage += error.message;
        }
        
        alert(errorMessage);
        return false;
    }
};

// ===== Disconnect Wallet =====
const disconnectWallet = () => {
    Web3State.isConnected = false;
    Web3State.provider = null;
    Web3State.signer = null;
    Web3State.ethersProvider = null;
    
    AppState.isWalletConnected = false;
    AppState.walletAddress = null;
    AppState.userBalance = 0;
    
    UI.updateWalletStatus();
    UI.updateDisplay();
    UI.updateClaimStatus('ready', 'Connect wallet to claim');
    
    console.log('Wallet disconnected');
};

// ===== Listen to Account Changes =====
const setupEventListeners = () => {
    if (window.ethereum) {
        // Account changed
        window.ethereum.on('accountsChanged', async (accounts) => {
            console.log('Accounts changed:', accounts);
            if (accounts.length === 0) {
                disconnectWallet();
            } else if (Web3State.isConnected) {
                // Reload balances for new account
                const walletAddress = accounts[0];
                AppState.walletAddress = walletAddress;
                
                const mcbBalance = await getMCBBalance(walletAddress);
                AppState.userBalance = parseFloat(mcbBalance);
                
                UI.updateWalletStatus();
                UI.updateDisplay();
                
                UI.addNotification({
                    title: '🔄 Account Changed',
                    message: `New wallet: ${Utils.shortenAddress(walletAddress)}`,
                    timestamp: Date.now()
                });
            }
        });

        // Chain changed
        window.ethereum.on('chainChanged', async (chainId) => {
            console.log('Chain changed:', chainId);
            const newChainId = parseInt(chainId, 16);
            Web3State.currentChainId = newChainId;
            
            if (newChainId !== Web3Config.chainIdDecimal && Web3State.isConnected) {
                UI.updateClaimStatus('error', 'Wrong Network - Switch to BNB Chain');
                alert('Please switch to BNB Smart Chain (Chain ID: 56)');
            } else if (newChainId === Web3Config.chainIdDecimal && Web3State.isConnected) {
                UI.updateClaimStatus('ready', 'Ready to Claim');
                // Reload balances
                if (AppState.walletAddress) {
                    const mcbBalance = await getMCBBalance(AppState.walletAddress);
                    AppState.userBalance = parseFloat(mcbBalance);
                    UI.updateDisplay();
                }
            }
        });
    }
};

// ===== Setup Transfer Event Listener =====
const setupTransferEventListener = (walletAddress) => {
    if (!Web3State.mcbContract) return;

    try {
        // Filter for Transfer events to this wallet
        const filter = Web3State.mcbContract.filters.Transfer(null, walletAddress);
        
        // Listen to Transfer events
        Web3State.mcbContract.on(filter, async (from, to, value, event) => {
            console.log('🎉 Transfer Event Detected!');
            console.log('From:', from);
            console.log('To:', to);
            console.log('Value:', ethers.formatUnits(value, 18));
            console.log('Tx Hash:', event.log.transactionHash);

            const amount = ethers.formatUnits(value, 18);
            
            // Update balance
            const newBalance = await getMCBBalance(walletAddress);
            AppState.userBalance = parseFloat(newBalance);
            UI.updateDisplay();

            // Add activity
            if (window.UI) {
                UI.addActivity({
                    icon: 'fas fa-coins',
                    title: 'MCB Tokens Received',
                    description: `Received ${Utils.formatNumber(parseFloat(amount))} MCB tokens`,
                    timestamp: Date.now()
                });

                // Add notification
                UI.addNotification({
                    title: '✅ Tokens Received',
                    message: `You received ${Utils.formatNumber(parseFloat(amount))} MCB!\nTx: ${event.log.transactionHash.slice(0, 10)}...`,
                    timestamp: Date.now()
                });
            }

            // Send Discord notification
            sendDiscordNotification({
                walletAddress: to,
                amount: amount,
                txHash: event.log.transactionHash,
                type: 'claim_success'
            });
        });

        console.log('✅ Transfer event listener setup complete');
    } catch (error) {
        console.error('Error setting up event listener:', error);
    }
};

// ===== Send Discord Notification =====
const sendDiscordNotification = async (data) => {
    // Check if Discord is enabled in config
    const webhookUrl = window.ConfigHelper ? window.ConfigHelper.getDiscordWebhook() : null;
    
    if (!webhookUrl) {
        console.log('⚠️ Discord webhook not configured in config.js');
        console.log('💡 To enable Discord notifications:');
        console.log('1. Open js/config.js');
        console.log('2. Set discord.webhookUrl to your Discord webhook URL');
        console.log('3. Set discord.enabled to true');
        return;
    }

    try {
        const { walletAddress, amount, txHash, type } = data;
        
        let embed;
        
        if (type === 'claim_success') {
            embed = {
                title: '🎉 MCB Tokens Claimed!',
                description: `A user has successfully claimed MCB tokens`,
                color: 0x8b5cf6, // Purple color
                fields: [
                    {
                        name: '💰 Amount',
                        value: `${amount} MCB`,
                        inline: true
                    },
                    {
                        name: '👤 Wallet',
                        value: `\`${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}\``,
                        inline: true
                    },
                    {
                        name: '🔗 Transaction',
                        value: `[View on BscScan](https://bscscan.com/tx/${txHash})`,
                        inline: false
                    }
                ],
                timestamp: new Date().toISOString(),
                footer: {
                    text: 'MeeChain Platform',
                    icon_url: 'https://www.genspark.ai/api/files/s/gUp5uO0M'
                }
            };
        }

        const payload = {
            embeds: [embed]
        };

        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            console.log('✅ Discord notification sent successfully');
        } else {
            console.error('❌ Failed to send Discord notification:', response.status);
        }
    } catch (error) {
        console.error('Error sending Discord notification:', error);
    }
};

// ===== Mint MCB Tokens (Claim Function) =====
const mintMCB = async (amount = 100) => {
    try {
        // Validation checks
        if (!Web3State.isConnected) {
            throw new Error('Wallet not connected');
        }

        if (!Web3State.mcbContract) {
            throw new Error('MCB Contract not initialized');
        }

        const walletAddress = await Web3State.signer.getAddress();
        
        // Check if on correct network
        const onBNBChain = await isOnBNBChain();
        if (!onBNBChain) {
            throw new Error('Please switch to BNB Chain');
        }

        console.log('🚀 Initiating mint transaction...');
        console.log('To:', walletAddress);
        console.log('Amount:', amount, 'MCB');

        // Convert amount to wei (18 decimals)
        const amountWei = ethers.parseUnits(amount.toString(), 18);

        // Estimate gas (optional but recommended)
        try {
            const gasEstimate = await Web3State.mcbContract.mint.estimateGas(
                walletAddress,
                amountWei
            );
            console.log('Estimated gas:', gasEstimate.toString());
        } catch (gasError) {
            console.warn('Could not estimate gas:', gasError.message);
        }

        // Call mint function
        const tx = await Web3State.mcbContract.mint(walletAddress, amountWei);
        
        console.log('📝 Transaction sent:', tx.hash);
        console.log('⏳ Waiting for confirmation...');

        // Wait for transaction to be mined
        const receipt = await tx.wait();
        
        console.log('✅ Transaction confirmed!');
        console.log('Block number:', receipt.blockNumber);
        console.log('Gas used:', receipt.gasUsed.toString());

        return {
            success: true,
            txHash: tx.hash,
            receipt: receipt,
            amount: amount
        };

    } catch (error) {
        console.error('❌ Mint transaction failed:', error);
        
        // Parse error message
        let errorMessage = 'Transaction failed';
        
        if (error.code === 'ACTION_REJECTED') {
            errorMessage = 'User rejected the transaction';
        } else if (error.code === 'INSUFFICIENT_FUNDS') {
            errorMessage = 'Insufficient BNB for gas fees';
        } else if (error.message) {
            errorMessage = error.message;
        }

        return {
            success: false,
            error: errorMessage
        };
    }
};

// ===== Get Transaction Status =====
const getTransactionStatus = async (txHash) => {
    try {
        const receipt = await Web3State.ethersProvider.getTransactionReceipt(txHash);
        
        if (!receipt) {
            return { status: 'pending', message: 'Transaction pending...' };
        }

        if (receipt.status === 1) {
            return { status: 'success', message: 'Transaction successful', receipt };
        } else {
            return { status: 'failed', message: 'Transaction failed', receipt };
        }
    } catch (error) {
        console.error('Error getting transaction status:', error);
        return { status: 'error', message: error.message };
    }
};

// ===== Cleanup Event Listeners =====
const cleanupEventListeners = () => {
    if (Web3State.mcbContract) {
        Web3State.mcbContract.removeAllListeners();
        console.log('🧹 Event listeners cleaned up');
    }
};

// ===== Export for use in main.js =====
window.Web3Integration = {
    config: Web3Config,
    state: Web3State,
    detectMetaMask,
    connectMetaMask,
    disconnectWallet,
    switchToBNBChain,
    isOnBNBChain,
    getMCBBalance,
    getT2PBalance,
    getCurrentChainId,
    setupEventListeners,
    mintMCB,
    getTransactionStatus,
    sendDiscordNotification,
    cleanupEventListeners
};

console.log('✅ Web3 Integration Module Loaded');
