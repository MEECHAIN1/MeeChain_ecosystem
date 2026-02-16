// ===== i18n Configuration =====
const i18nConfig = {
    defaultLanguage: 'en',
    supportedLanguages: ['en', 'th'],
    currentLanguage: 'en'
};

// ===== Translation Data =====
const translations = {
    en: {
        // Navigation
        nav: {
            dashboard: 'Dashboard',
            activity: 'Activity',
            contributors: 'Contributors',
            connectWallet: 'Connect Wallet',
            disconnect: 'Disconnect'
        },
        
        // Hero Section
        hero: {
            title1: 'Claim Your',
            title2: 'MCB Tokens',
            title3: 'Now',
            subtitle: 'Join the MeeChain ecosystem and receive your rewards through our decentralized platform',
            stats: {
                totalClaimed: 'Total Claimed',
                activeUsers: 'Active Users',
                totalRewards: 'Total Rewards'
            }
        },
        
        // Claim Section
        claim: {
            title: 'Claim MCB Tokens',
            statusReady: 'Ready to Claim',
            statusProcessing: 'Processing...',
            statusSuccess: 'Claim Successful!',
            statusError: 'Claim Failed',
            statusConnecting: 'Connecting Wallet...',
            statusSwitching: 'Switching to BNB Chain...',
            statusLoading: 'Loading balances...',
            yourBalance: 'Your Balance',
            availableToClaim: 'Available to Claim',
            claimButton: 'Claim MCB Now',
            claimInfo: 'Claiming will mint new MCB tokens to your wallet',
            processing: 'Processing your claim...'
        },
        
        // Flow Diagram
        flow: {
            title: 'System Architecture Flow',
            steps: {
                frontend: {
                    title: 'Frontend',
                    desc: 'User clicks Claim MCB'
                },
                backend: {
                    title: 'Backend',
                    desc: 'POST /claim verification'
                },
                t2p: {
                    title: 'T2P Engine',
                    desc: 'mintMCB() execution'
                },
                firestore: {
                    title: 'Firestore',
                    desc: 'Update balance & timeline'
                },
                discord: {
                    title: 'Discord',
                    desc: 'Notification sent'
                }
            },
            status: {
                active: 'Active',
                idle: 'Idle',
                processing: 'Processing',
                completed: 'Completed'
            }
        },
        
        // Activity Section
        activity: {
            title: 'Recent Activity',
            systemInit: 'System Initialized',
            systemInitDesc: 'MeeChain platform is ready for claims',
            walletConnected: 'Wallet Connected',
            walletConnectedDesc: 'Connected wallet: {address}',
            tokensClaimed: 'MCB Tokens Claimed',
            tokensClaimedDesc: 'Successfully claimed {amount} MCB tokens',
            justNow: 'Just now',
            minuteAgo: '{count} minute ago',
            minutesAgo: '{count} minutes ago',
            hourAgo: '{count} hour ago',
            hoursAgo: '{count} hours ago',
            dayAgo: '{count} day ago',
            daysAgo: '{count} days ago'
        },
        
        // Contributors Section
        contributors: {
            title: 'Top Contributors',
            anonymous: 'Anonymous User',
            newUser: 'New'
        },
        
        // Notifications
        notifications: {
            title: 'Discord Notifications',
            welcome: {
                title: '🚀 Welcome to MeeChain',
                message: 'Connect your wallet to start claiming MCB tokens!'
            },
            walletConnected: {
                title: '🔗 MetaMask Connected',
                message: 'Wallet: {address}\nMCB Balance: {balance}'
            },
            accountChanged: {
                title: '🔄 Account Changed',
                message: 'New wallet: {address}'
            },
            claimSuccess: {
                title: '✅ Claim Successful',
                message: 'You have claimed {amount} MCB tokens!'
            }
        },
        
        // Modal
        modal: {
            success: {
                title: 'Claim Successful!',
                description: 'Your MCB tokens have been minted and added to your balance.',
                amountClaimed: 'Amount Claimed:',
                newBalance: 'New Balance:',
                button: 'Got it!'
            }
        },
        
        // Errors & Messages
        messages: {
            installMetaMask: 'Please install MetaMask to use this feature!\n\nVisit: https://metamask.io',
            connectWalletFirst: 'Please connect your wallet first!',
            noTokensAvailable: 'No tokens available to claim!',
            claimError: 'An error occurred during the claim process. Please try again.',
            wrongNetwork: 'Wrong Network - Switch to BNB Chain',
            switchToBNB: 'Please switch to BNB Smart Chain (Chain ID: 56)',
            userRejected: 'User rejected the connection.',
            connectionFailed: 'Failed to connect wallet. '
        },
        
        // Network Info
        network: {
            name: 'BNB Smart Chain',
            chainId: 'Chain ID: 56',
            connectedTo: 'Connected to BNB Chain'
        }
    },
    
    th: {
        // Navigation
        nav: {
            dashboard: 'แดชบอร์ด',
            activity: 'กิจกรรม',
            contributors: 'ผู้มีส่วนร่วม',
            connectWallet: 'เชื่อมต่อกระเป๋า',
            disconnect: 'ตัดการเชื่อมต่อ'
        },
        
        // Hero Section
        hero: {
            title1: 'รับ',
            title2: 'โทเค็น MCB',
            title3: 'ของคุณตอนนี้',
            subtitle: 'เข้าร่วมระบบนิเวศ MeeChain และรับรางวัลของคุณผ่านแพลตฟอร์มแบบกระจายอำนาจ',
            stats: {
                totalClaimed: 'รับทั้งหมด',
                activeUsers: 'ผู้ใช้งาน',
                totalRewards: 'รางวัลทั้งหมด'
            }
        },
        
        // Claim Section
        claim: {
            title: 'รับโทเค็น MCB',
            statusReady: 'พร้อมรับโทเค็น',
            statusProcessing: 'กำลังดำเนินการ...',
            statusSuccess: 'รับโทเค็นสำเร็จ!',
            statusError: 'การรับโทเค็นล้มเหลว',
            statusConnecting: 'กำลังเชื่อมต่อกระเป๋า...',
            statusSwitching: 'กำลังเปลี่ยนเครือข่ายเป็น BNB Chain...',
            statusLoading: 'กำลังโหลดยอดคงเหลือ...',
            yourBalance: 'ยอดคงเหลือของคุณ',
            availableToClaim: 'พร้อมรับ',
            claimButton: 'รับ MCB ตอนนี้',
            claimInfo: 'การรับจะสร้างโทเค็น MCB ใหม่ไปยังกระเป๋าของคุณ',
            processing: 'กำลังประมวลผลการรับของคุณ...'
        },
        
        // Flow Diagram
        flow: {
            title: 'โฟลว์สถาปัตยกรรมระบบ',
            steps: {
                frontend: {
                    title: 'ส่วนหน้า',
                    desc: 'ผู้ใช้คลิกรับ MCB'
                },
                backend: {
                    title: 'ส่วนหลัง',
                    desc: 'ยืนยัน POST /claim'
                },
                t2p: {
                    title: 'T2P Engine',
                    desc: 'ดำเนินการ mintMCB()'
                },
                firestore: {
                    title: 'Firestore',
                    desc: 'อัพเดทยอดและไทม์ไลน์'
                },
                discord: {
                    title: 'Discord',
                    desc: 'ส่งการแจ้งเตือน'
                }
            },
            status: {
                active: 'ใช้งานอยู่',
                idle: 'รอดำเนินการ',
                processing: 'กำลังดำเนินการ',
                completed: 'เสร็จสมบูรณ์'
            }
        },
        
        // Activity Section
        activity: {
            title: 'กิจกรรมล่าสุด',
            systemInit: 'เริ่มต้นระบบ',
            systemInitDesc: 'แพลตฟอร์ม MeeChain พร้อมสำหรับการรับโทเค็น',
            walletConnected: 'เชื่อมต่อกระเป๋าแล้ว',
            walletConnectedDesc: 'เชื่อมต่อกระเป๋า: {address}',
            tokensClaimed: 'รับโทเค็น MCB แล้ว',
            tokensClaimedDesc: 'รับโทเค็น MCB จำนวน {amount} สำเร็จ',
            justNow: 'เมื่อสักครู่',
            minuteAgo: '{count} นาทีที่แล้ว',
            minutesAgo: '{count} นาทีที่แล้ว',
            hourAgo: '{count} ชั่วโมงที่แล้ว',
            hoursAgo: '{count} ชั่วโมงที่แล้ว',
            dayAgo: '{count} วันที่แล้ว',
            daysAgo: '{count} วันที่แล้ว'
        },
        
        // Contributors Section
        contributors: {
            title: 'ผู้มีส่วนร่วมอันดับต้น',
            anonymous: 'ผู้ใช้ไม่ระบุชื่อ',
            newUser: 'ใหม่'
        },
        
        // Notifications
        notifications: {
            title: 'การแจ้งเตือน Discord',
            welcome: {
                title: '🚀 ยินดีต้อนรับสู่ MeeChain',
                message: 'เชื่อมต่อกระเป๋าเพื่อเริ่มรับโทเค็น MCB!'
            },
            walletConnected: {
                title: '🔗 เชื่อมต่อ MetaMask แล้ว',
                message: 'กระเป๋า: {address}\nยอด MCB: {balance}'
            },
            accountChanged: {
                title: '🔄 เปลี่ยนบัญชี',
                message: 'กระเป๋าใหม่: {address}'
            },
            claimSuccess: {
                title: '✅ รับโทเค็นสำเร็จ',
                message: 'คุณได้รับโทเค็น MCB จำนวน {amount}!'
            }
        },
        
        // Modal
        modal: {
            success: {
                title: 'รับโทเค็นสำเร็จ!',
                description: 'โทเค็น MCB ของคุณถูกสร้างและเพิ่มเข้ายอดคงเหลือแล้ว',
                amountClaimed: 'จำนวนที่รับ:',
                newBalance: 'ยอดคงเหลือใหม่:',
                button: 'เข้าใจแล้ว!'
            }
        },
        
        // Errors & Messages
        messages: {
            installMetaMask: 'กรุณาติดตั้ง MetaMask เพื่อใช้ฟีเจอร์นี้!\n\nเยี่ยมชม: https://metamask.io',
            connectWalletFirst: 'กรุณาเชื่อมต่อกระเป๋าก่อน!',
            noTokensAvailable: 'ไม่มีโทเค็นที่สามารถรับได้!',
            claimError: 'เกิดข้อผิดพลาดในระหว่างการรับโทเค็น กรุณาลองอีกครั้ง',
            wrongNetwork: 'เครือข่ายผิด - เปลี่ยนเป็น BNB Chain',
            switchToBNB: 'กรุณาเปลี่ยนเป็น BNB Smart Chain (Chain ID: 56)',
            userRejected: 'ผู้ใช้ปฏิเสธการเชื่อมต่อ',
            connectionFailed: 'การเชื่อมต่อกระเป๋าล้มเหลว '
        },
        
        // Network Info
        network: {
            name: 'BNB Smart Chain',
            chainId: 'Chain ID: 56',
            connectedTo: 'เชื่อมต่อกับ BNB Chain'
        }
    }
};

// ===== i18n Functions =====
const i18n = {
    // Get current language
    getCurrentLanguage: () => {
        return i18nConfig.currentLanguage;
    },

    // Set language
    setLanguage: (lang) => {
        if (i18nConfig.supportedLanguages.includes(lang)) {
            i18nConfig.currentLanguage = lang;
            localStorage.setItem('meechain_language', lang);
            i18n.updatePageContent();
            console.log(`Language changed to: ${lang}`);
            return true;
        }
        return false;
    },

    // Get translation by key path (e.g., 'hero.title1')
    t: (keyPath, replacements = {}) => {
        const keys = keyPath.split('.');
        let value = translations[i18nConfig.currentLanguage];
        
        for (const key of keys) {
            if (value && typeof value === 'object') {
                value = value[key];
            } else {
                console.warn(`Translation key not found: ${keyPath}`);
                return keyPath;
            }
        }
        
        // Replace placeholders like {address}, {amount}
        if (typeof value === 'string' && Object.keys(replacements).length > 0) {
            Object.keys(replacements).forEach(key => {
                value = value.replace(`{${key}}`, replacements[key]);
            });
        }
        
        return value || keyPath;
    },

    // Update all page content with current language
    updatePageContent: () => {
        const lang = i18nConfig.currentLanguage;
        
        // Update nav links
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = i18n.t(key);
            
            if (element.tagName === 'INPUT' || element.tagName === 'BUTTON') {
                element.value = translation;
            } else {
                element.textContent = translation;
            }
        });

        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            element.placeholder = i18n.t(key);
        });

        // Update titles
        document.querySelectorAll('[data-i18n-title]').forEach(element => {
            const key = element.getAttribute('data-i18n-title');
            element.title = i18n.t(key);
        });

        // Update language selector
        const langSelector = document.getElementById('languageSelector');
        if (langSelector) {
            langSelector.value = lang;
        }

        console.log(`✅ Page content updated to: ${lang}`);
    },

    // Initialize i18n
    init: () => {
        // Load saved language from localStorage
        const savedLang = localStorage.getItem('meechain_language');
        if (savedLang && i18nConfig.supportedLanguages.includes(savedLang)) {
            i18nConfig.currentLanguage = savedLang;
        }

        // Update page content
        i18n.updatePageContent();
        
        console.log('✅ i18n initialized with language:', i18nConfig.currentLanguage);
    }
};

// ===== Export =====
window.i18n = i18n;

console.log('✅ i18n Module Loaded');
