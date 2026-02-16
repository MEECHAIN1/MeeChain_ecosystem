# 🚀 MeeChain Quick Start Guide

![MeeChain Logo](https://www.genspark.ai/api/files/s/ylv9LOpp)

ยินดีต้อนรับสู่ **MeeChain Platform** - แพลตฟอร์ม Web3 สำหรับการ Claim โทเค็น MCB บน BNB Smart Chain!

---

## 📋 ตรวจสอบก่อนเริ่มต้น

### สิ่งที่คุณต้องมี:

- ✅ **MetaMask Extension** - [ดาวน์โหลดที่นี่](https://metamask.io/download/)
- ✅ **BNB ในกระเป๋า** (สำหรับค่า Gas เมื่อทำ Claim)
- ✅ **Browser ที่รองรับ** - Chrome, Firefox, Edge, Brave

### สิ่งที่พร้อมใช้งานแล้ว:

- ✅ **Firebase** - ตั้งค่าเรียบร้อยแล้ว
- ✅ **Smart Contract** - MCB Token บน BNB Chain
- ✅ **Mission Scripts** - สคริปต์สำหรับตรวจสอบยอด
- ✅ **Multi-language** - รองรับภาษาไทยและอังกฤษ

---

## 🌐 การใช้งานเว็บไซต์

### ขั้นตอนที่ 1: เปิดเว็บไซต์

```bash
# วิธีที่ 1: เปิดไฟล์ index.html ใน Browser
# วิธีที่ 2: ใช้ Local Server
python -m http.server 8000

# จากนั้นเปิด: http://localhost:8000
```

### ขั้นตอนที่ 2: เชื่อมต่อ MetaMask

1. คลิกปุ่ม **"Connect Wallet"** ที่มุมขวาบน
2. MetaMask จะเด้งขึ้นมา → เลือกบัญชีที่ต้องการ
3. คลิก **"Connect"**

![Connect Wallet](https://via.placeholder.com/800x400/3b82f6/ffffff?text=Click+Connect+Wallet+Button)

### ขั้นตอนที่ 3: สลับไปยัง BNB Chain (อัตโนมัติ)

- ถ้าคุณอยู่ที่ Network อื่น ระบบจะขอให้สลับอัตโนมัติ
- คลิก **"Switch Network"** ใน MetaMask
- ถ้ายังไม่มี BNB Chain ระบบจะเพิ่มให้อัตโนมัติ

### ขั้นตอนที่ 4: ดูยอด MCB ของคุณ

- ยอด MCB จะแสดงในส่วน **"Your Balance"**
- ระบบอ่านจาก Blockchain โดยตรง (ใช้เวลา 2-3 วินาที)

### ขั้นตอนที่ 5: Claim MCB Tokens

1. คลิกปุ่ม **"Claim MCB Now"**
2. ดูแอนิเมชัน Flow การทำงาน (5 ขั้นตอน)
3. ยืนยัน Transaction ใน MetaMask (ถ้าจำเป็น)
4. รอการยืนยันจาก Blockchain (~5 วินาที)
5. เสร็จแล้ว! 🎉 โทเค็นจะเข้ากระเป๋าของคุณ

### ขั้นตอนที่ 6: เปลี่ยนภาษา

- คลิกที่ **🇬🇧 EN** หรือ **🇹🇭 TH** ตรงมุมขวาบน
- ภาษาจะเปลี่ยนทันที ไม่ต้องโหลดหน้าใหม่

---

## 💻 การใช้งาน Mission Scripts (สำหรับ Developer)

### ติดตั้งครั้งแรก (เพียงครั้งเดียว)

```bash
# 1. ติดตั้ง Dependencies
npm install

# 2. สร้างไฟล์ .env
cp .env.example .env

# 3. แก้ไขไฟล์ .env
nano .env

# เพิ่มค่าเหล่านี้:
SENDER_PRIVATE_KEY=0xYourPrivateKeyHere
MCB_API_KEY=n37n6oITVL5lrGiL6TT5qywx6c3cy882
VITE_CHAIN_ID=56
VITE_TOKEN_ADDRESS=0x8Da6Eb1cd5c0C8cf84bD522AB7c11747DB1128C9
```

### ใช้งานประจำวัน

#### 🌅 Morning Ritual (เช้า)

```bash
# ตรวจสอบยอดทุกโทเค็น
npm run morning:check

# ผลลัพธ์:
# ✅ BNB Balance: 0.5234 BNB
# ✅ MCB Balance: 1,234.56 MCB
# ✅ T2P Balance: 5,678.90 T2P

# ทดสอบ RPC Connection
npm run morning:rpc

# ผลลัพธ์:
# ✅ Connected to chain ID: 56
# ✅ Latest block: 12345678
# ✅ Gas price: 3.5 Gwei

# รันทั้งสองอย่างพร้อมกัน
npm run morning:all
```

#### 📝 กรอกข้อมูลใน Badge

```bash
# ไปที่ไฟล์:
missions/morning/badge.md

# กรอกข้อมูล:
- BNB Balance
- MCB Balance
- RPC Status
- ชื่อ Contributor
- เวลา
- Notes
```

---

## 🔥 Firebase - ตรวจสอบข้อมูล

### ใช้งาน Firebase Console

```javascript
// เปิด Browser Console (F12 → Console)

// ตรวจสอบว่า Firebase ทำงานหรือไม่
FirebaseIntegration.state.initialized
// → true = ทำงาน, false = ไม่ทำงาน

// ดูสถิติแพลตฟอร์ม
await FirebaseIntegration.getPlatformStats()
// → {totalClaims: 10, totalUsers: 5, totalAmount: 1000}

// ดูประวัติ Claim ของ Wallet
await FirebaseIntegration.getUserClaims('0x123...')
// → [{amount: 100, txHash: '0xabc...', timestamp: ...}]

// บันทึก Mission
await FirebaseIntegration.logMission({
    type: 'morning',
    contributor: 'Alice',
    action: 'balance_check',
    result: {mcb: 1000, bnb: 0.5}
})
```

### ดูข้อมูลใน Firestore Console

1. ไปที่: https://console.firebase.google.com
2. เลือกโปรเจกต์: **meechainmeebot-v1-218162-261fc**
3. ไปที่ **Firestore Database**
4. ดู Collections:
   - `claims` - ประวัติการ Claim ทั้งหมด
   - `users` - ข้อมูลผู้ใช้
   - `activities` - กิจกรรมต่างๆ
   - `missions` - ประวัติ Mission
   - `contributors` - ข้อมูล Contributor และ Badges

---

## 🎯 เป้าหมายรายวัน (Daily Goals)

### 🌅 เช้า (6:00 - 9:00)
- [ ] รัน `npm run morning:check`
- [ ] รัน `npm run morning:rpc`
- [ ] กรอกข้อมูลใน `badge.md`
- [ ] บันทึกลง Firebase

### ☀️ กลางวัน (12:00 - 14:00)
- [ ] (สคริปต์กำลังพัฒนา)
- [ ] ตรวจสอบ Whitelist
- [ ] แจกจ่ายโทเค็น

### 🌙 เย็น (18:00 - 21:00)
- [ ] (สคริปต์กำลังพัฒนา)
- [ ] ตรวจสอบยอดหลังแจกจ่าย
- [ ] สรุปประจำวัน

### 🗓️ สุดสัปดาห์ (วันอาทิตย์)
- [ ] (สคริปต์กำลังพัฒนา)
- [ ] หมุนเวียน API Keys
- [ ] ทบทวน Whitelist
- [ ] สร้าง Snapshot

---

## 🏆 ระบบ Badge

ทำภารกิจเพื่อรับ Badge!

| Badge | เงื่อนไข | สถานะ |
|-------|---------|-------|
| 🌅 **Morning Warrior** | ทำภารกิจเช้า 7 วัน | พร้อมใช้งาน |
| ☀️ **Balance Master** | ตรวจสอบยอด 30 ครั้ง | พร้อมใช้งาน |
| 🧪 **RPC Guardian** | ทดสอบ RPC 20 ครั้ง | พร้อมใช้งาน |
| 📊 **Data Champion** | บันทึก Firebase 100 ครั้ง | พร้อมใช้งาน |
| 🏆 **Ritual Legend** | ได้ Badge ทั้งหมด | พร้อมใช้งาน |

---

## 🐛 แก้ปัญหาที่พบบ่อย

### ❌ ปัญหา: MetaMask ไม่เด้งขึ้นมา
```
✅ วิธีแก้:
1. ตรวจสอบว่าติดตั้ง MetaMask แล้ว
2. ลอง Refresh หน้าเว็บ (F5)
3. เปิด MetaMask Extension ด้วยตนเอง
```

### ❌ ปัญหา: ไม่แสดงยอด MCB
```
✅ วิธีแก้:
1. ตรวจสอบว่าเชื่อมต่อ Wallet แล้ว
2. ตรวจสอบว่าอยู่ที่ BNB Chain (56)
3. รอ 5-10 วินาที (อ่านข้อมูลจาก Blockchain)
4. เปิด Console (F12) ดู Error
```

### ❌ ปัญหา: npm run morning:check ไม่ทำงาน
```
✅ วิธีแก้:
1. ตรวจสอบว่า npm install แล้ว
2. ตรวจสอบไฟล์ .env (มี SENDER_PRIVATE_KEY)
3. ตรวจสอบ Private Key ถูกต้อง (ขึ้นต้นด้วย 0x)
4. ลองรันด้วย: node missions/morning/check.js check
```

### ❌ ปัญหา: Firebase ไม่บันทึกข้อมูล
```
✅ วิธีแก้:
1. เปิด Console: FirebaseIntegration.state.initialized
2. ถ้า false → ตรวจสอบ js/config.js
3. ตรวจสอบ Firebase config ถูกต้อง
4. ตรวจสอบ Firebase Rules ใน Console
```

---

## 📱 รองรับอุปกรณ์

| อุปกรณ์ | สถานะ | หมายเหตุ |
|---------|-------|----------|
| 💻 Desktop | ✅ รองรับ | ใช้งานได้เต็มประสิทธิภาพ |
| 💻 Laptop | ✅ รองรับ | ใช้งานได้เต็มประสิทธิภาพ |
| 📱 Tablet | ✅ รองรับ | Responsive design |
| 📱 Mobile | ✅ รองรับ | MetaMask mobile app |

---

## 🔐 ความปลอดภัย

### ⚠️ สิ่งที่ควรระวัง:

- ❌ **อย่าแชร์ Private Key ของคุณ!**
- ❌ **อย่า Commit ไฟล์ .env ขึ้น GitHub!**
- ❌ **อย่าใช้ Private Key เดียวกันสำหรับ Production และ Test!**

### ✅ สิ่งที่ควรทำ:

- ✅ เก็บ Private Key ใน .env file
- ✅ เพิ่ม .env ไปใน .gitignore
- ✅ ใช้ Wallet ต่างกันสำหรับ Test และ Production
- ✅ หมุนเวียน API Keys เป็นประจำ
- ✅ ตั้งค่า Firebase Rules ให้ปลอดภัย

---

## 🚀 Deploy เว็บไซต์

### วิธีที่ 1: GitHub Pages (แนะนำ)

```bash
# 1. Push ขึ้น GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/meechain.git
git push -u origin main

# 2. เปิด GitHub Pages
# Settings → Pages → Source: main → Save

# 3. เว็บไซต์จะอยู่ที่:
https://username.github.io/meechain
```

### วิธีที่ 2: Netlify (ง่ายที่สุด)

1. ไปที่: https://app.netlify.com
2. ลาก Folder `meechain-platform` ลงช่อง Drop Zone
3. เสร็จแล้ว! จะได้ URL ทันที

### วิธีที่ 3: Vercel

```bash
# 1. ติดตั้ง Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Production
vercel --prod
```

---

## 📊 ข้อมูลสำคัญ

### 🔗 Smart Contracts

```
MCB Token:
Address: 0x8Da6Eb1cd5c0C8cf84bD522AB7c11747DB1128C9
Network: BNB Smart Chain (56)
Explorer: https://bscscan.com/address/0x8Da6Eb1cd5c0C8cf84bD522AB7c11747DB1128C9

T2P Token:
Address: 0x318059eb1254ad209bcc0950451197333cef650c
Network: BNB Smart Chain (56)
```

### 🔑 API Keys

```
MCB API Key: n37n6oITVL5lrGiL6TT5qywx6c3cy882
Key ID: c53e2a6e-c258-4603-829e-3c9dc41455c7
RPC URL: https://mainnet.coinbase.com/v2/{API_KEY}
```

### 🔥 Firebase

```
Project ID: meechainmeebot-v1-218162-261fc
Console: https://console.firebase.google.com
```

---

## 📚 เอกสารเพิ่มเติม

1. **README.md** - ภาพรวมโปรเจกต์ทั้งหมด
2. **SETUP.md** - คู่มือติดตั้งและตั้งค่า
3. **PROJECT-STATUS.md** - สถานะปัจจุบันของโปรเจกต์
4. **PHASE2-COMPLETE.md** - รายละเอียด Phase 2
5. **PHASE3-COMPLETE.md** - รายละเอียด Phase 3
6. **missions/README.md** - คู่มือ Mission System

---

## 🎉 ยินดีด้วย! คุณพร้อมแล้ว!

### ขั้นตอนต่อไป:

1. ✅ ทดสอบเว็บไซต์ในเครื่อง
2. ✅ รัน Morning Mission Script
3. ✅ เชื่อมต่อ MetaMask และทดสอบ Claim
4. ✅ ตรวจสอบข้อมูลใน Firebase Console
5. ✅ Deploy เว็บไซต์ขึ้น Production
6. ✅ แชร์กับทีมและชุมชน

---

## 🆘 ต้องการความช่วยเหลือ?

- 📖 อ่านเอกสารใน [README.md](README.md)
- 🐛 ตรวจสอบ Console (F12 → Console)
- 💬 ถามใน Discord Server
- 📧 ติดต่อทีมพัฒนา

---

**🎊 สนุกกับการใช้งาน MeeChain Platform! 🎊**

**Made with 💜 by MeeChain Community**

*Last Updated: February 16, 2026*
