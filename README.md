# แพลตฟอร์มสื่อการสอนอีเลิร์นนิง — รายวิชา 21900-1005 เครือข่ายคอมพิวเตอร์

เว็บไซต์สื่อการสอนแบบโต้ตอบในรูปแบบ **E-Learning 3 เสาหลัก (Slides ↔ Study & Self-Check Worksheet ↔ Interactive Lab)** สำหรับนักศึกษาระดับ ปวช.1 สาขาวิชาเทคโนโลยีสารสนเทศ เพื่อใช้ประกอบการจัดการเรียนการสอนและงานวิจัยในชั้นเรียน (Classroom Action Research)

**เจ้าของผลงานและผู้วิจัย:** **คุณ ชนกันต์ แสงขัติย์** (Chanakan) — สาขาวิชาเทคโนโลยีสารสนเทศ วิทยาลัยเทคโนโลยีโปลิเทคนิคลานนา เชียงใหม่  
**GitHub Repository:** `https://github.com/chanakansa2544-byte/-.git`

---

## ประวัติการอัปเดตและแพตช์โน้ตทุกเวอร์ชัน (Patch Notes)

> หมายเหตุ: ทุกเวอร์ชันถูกแยก Branch และ Tag ไว้อย่างเป็นระบบบน GitHub โดยไม่เขียนทับโค้ดเก่า เพื่อให้สามารถตรวจสอบย้อนหลังและติดตามความก้าวหน้าได้ตลอดเวลา

| เวอร์ชัน / Tag | Branch | วันที่อัปเดต | สรุปสิ่งที่อัปเดตและพัฒนาในเวอร์ชันนี้ | แพตช์โน้ตฉบับเต็ม |
|---|---|---|---|---|
| **`v2.4.0`** *(ล่าสุด)* | `v2.4-units-3-4` / `main` | 2026-12-18 | **หน่วยที่ 3–4 ครบสมบูรณ์ 100% (`w07, w10, w11, w12`):** เพิ่มสไลด์, ใบเนื้อหา, ใบงาน และ 4 ห้องแล็บใหม่ (TCP/IP Encapsulation & Ports, Subnetting & Helpdesk L1–L7, NOS & VM Network Modes, Linux `chmod` & NTFS Effective Permissions) รวม 14 บทเรียนพร้อมใช้ | [`PATCH_NOTES/v2.4.0.md`](./PATCH_NOTES/v2.4.0.md) |
| **`v2.3.0`** | `v2.3-units-1-2` | 2026-12-18 | **หน่วยที่ 1–2 ครบสมบูรณ์ 100% (`w01, w02, w03, w05, w06`):** เพิ่มสไลด์, ใบเนื้อหา, ใบงานตรวจคำตอบ และ 5 ห้องแล็บใหม่ (Duplex, PAN–WAN, P2P/Client-Server, เข้าหัวสาย T568A/B & ตู้แร็ค, อุปกรณ์ & Wi-Fi AP) + จัดกลุ่มหน้าหลักตามหน่วย + Smart Unit Switcher + สุ่มลำดับตัวเลือก ก–ง | [`PATCH_NOTES/v2.3.0.md`](./PATCH_NOTES/v2.3.0.md) |
| **`v2.2.0-demo`** | `v2.2-security-guard` | 2026-12-17 | **ระบบป้องกันในห้องเรียน (Anti-Tamper & F12 Guard):** บล็อก `F12`, `Ctrl+Shift+I/J/C`, `Ctrl+U`, `Ctrl+S`, คลิกขวา Inspect, คืนค่าคะแนนใบงานอัตโนมัติเมื่อถูกแก้ DOM, และเพิ่มคีย์ลัดเฉพาะผู้สอน `Ctrl+Alt+Shift+D` | [`PATCH_NOTES/v2.2.0-demo.md`](./PATCH_NOTES/v2.2.0-demo.md) |
| **`v2.1.0-demo`** | `v2.1-ux-polish` | 2026-12-17 | **ปรับ UX ให้ง่ายขึ้น & คมชัดในโหมดมืด:** ลดความซ้ำซ้อนหน้าหลัก ใส่ขั้นตอน 3 ขั้น, แยกสีประจำบทเรียน, เพิ่มแถบสลับบทเรียนด่วน, และปรับ Dark Mode แยก 4 ระดับให้ไม่กลืนกัน | [`PATCH_NOTES/v2.1.0-demo.md`](./PATCH_NOTES/v2.1.0-demo.md) |
| **`v2.0.0-demo`** | `v2.0-demo` | 2026-12-17 | **เปิดตัวระบบ E-Learning 3 เสาหลัก:** เพิ่ม Slide Viewer, Study & Worksheet Self-Check, ทางลัดย้อนทบทวน, แผนผัง 17 สัปดาห์ (`#/roadmap`), หน่วยสาธิตใหม่ `w04`, อัปเกรด `w08/w09/w13/w15` ให้รองรับมือถือ `390px` | [`PATCH_NOTES/v2.0.0-demo.md`](./PATCH_NOTES/v2.0.0-demo.md) |
| **`v1.0.0-original`** | `v1.0-original` | 2026-12-14 | **เวอร์ชันต้นฉบับ:** พอร์ทัลรวมแล็บโต้ตอบ 4 สัปดาห์ (`w08`, `w09`, `w13`, `w15`) เก็บสำรองครบ 7 ไฟล์ไว้ที่ `archive/v1.0-original/` | [`PATCH_NOTES/v1.0.0.md`](./PATCH_NOTES/v1.0.0.md) |

- ดูบันทึกประวัติการเปลี่ยนแปลงเรียงลำดับทั้งหมดได้ที่ [`CHANGELOG.md`](./CHANGELOG.md)
- ดูแผนการพัฒนาครบทุกหน่วยการเรียนรู้และแผนเฟส 2 (Login/Backend) ได้ที่ [`DEVELOPMENT_PLAN.md`](./DEVELOPMENT_PLAN.md)

---

## จุดเด่นและขอบเขตในเวอร์ชัน `v2.3.0` (พร้อมใช้งานจริง 10 บทเรียน)

1. **รูปแบบการเรียนรู้ 3 เสาหลักเชื่อมถึงกันในทุกบทเรียน:**
   - **เสาที่ 1 — สไลด์บทเรียน (`Slides`):** สรุปแนวคิดสำคัญอ่านง่าย รองรับปุ่มนำทาง สารบัญสไลด์ และคีย์บอร์ดลูกศรซ้าย/ขวา
   - **เสาที่ 2 — ใบเนื้อหาและใบงานตรวจคำตอบ (`Study & Worksheet`):** อ่านทบทวนใบเนื้อหา ตอบคำถามใบงาน (สุ่มลำดับตัวเลือก ก–ง) และกดตรวจผลคะแนนพร้อมเฉลยทันทีแบบ In-Memory
   - **เสาที่ 3 — ห้องแล็บโต้ตอบ (`Interactive Lab`):** ลงมือทดลองจริง พร้อมแถบ **`ติดขัดหรือไม่เข้าใจขั้นตอน? เปิดดูสไลด์หรือใบเนื้อหาทบทวนได้ทันที`**
2. **บทเรียนที่เปิดให้ใช้งานจริงแล้ว (10 บทเรียน):**
   - **หน่วยที่ 1 (ครบทั้งหน่วย):** `w01` (องค์ประกอบ & ทิศทางสื่อสาร), `w02` (PAN–WAN & มาตรฐาน IEEE), `w03` (P2P vs Client-Server)
   - **หน่วยที่ 2 (ครบทั้งหน่วย):** `w04` (OSI 7 Layers & สื่อกลาง), `w05` (เข้าหัวสาย T568A/B & ตู้แร็ค 19"), `w06` (อุปกรณ์เครือข่าย & Wi-Fi AP)
   - **หน่วยที่ 3–5 (ชุดแกนหลัก):** `w08` (Binary 8 บิต & Subnetting), `w09` (IPv6, ncpa.cpl, CLI & Break-Fix), `w13` (DHCP DORA & DNS `nslookup`), `w15` (Firewall ACL & Phishing Forensics)
3. **ความปลอดภัยในห้องเรียน (`security-guard.js`):** บล็อก `F12` / `Ctrl+Shift+I/J/C` / คลิกขวา Inspect และคืนค่าคะแนนอัตโนมัติหากถูกแก้ DOM (ผู้สอนกด `Ctrl+Alt+Shift+D` เพื่อปลดล็อกชั่วคราว)
4. **ขอบเขตที่รอทำหลังเนื้อหาครบ (เฟส 2 — `v3.0.0`):** ยังไม่เปิดใช้ระบบล็อกอิน (Login/SSO), ระบบข้อสอบปลายภาค (`w18`), และการเก็บคะแนนลงฐานข้อมูลหลังบ้าน

---

## โครงสร้างไฟล์และการแยกเวอร์ชัน

```text
เว็ปสื่อการสอน/
├── index.html                        # หน้าแอปหลัก E-Learning SPA
├── .nojekyll                         # กำหนดให้ GitHub Pages เสิร์ฟไฟล์ Static ตรงๆ
├── .gitignore                        # ยกเว้น node_modules/, playwright-report/, test-results/
├── DEVELOPMENT_PLAN.md               # แผนการพัฒนาต่อฉบับสมบูรณ์ครบ 17 สัปดาห์ + แผนเฟส 2
├── DEMO_SUMMARY.md                   # สรุปเปรียบเทียบ v1.0 vs เดโม vs แผนในอนาคต
├── CHANGELOG.md                      # ประวัติการเปลี่ยนแปลงทุกเวอร์ชัน
├── PATCH_NOTES/                      # แพตช์โน้ตฉบับเต็มแยกตามแต่ละเวอร์ชัน
│   ├── v1.0.0.md
│   ├── v2.0.0-demo.md
│   ├── v2.1.0-demo.md
│   ├── v2.2.0-demo.md
│   └── v2.3.0.md
├── archive/
│   └── v1.0-original/                # สำเนาโค้ดต้นฉบับ v1.0.0 (7 ไฟล์ ไม่แก้ไข)
├── assets/
│   ├── css/                          # Design System Tokens & App Stylesheet (Light + Dark)
│   └── js/
│       ├── icons.js                  # Bootstrap window.NetLab, SVG Icons, Theme & escapeHtml
│       ├── course-data.js            # ข้อมูลหลักสูตร 6 หน่วย 17 สัปดาห์ & แผนเฟส 2
│       ├── demo-content.js           # เนื้อหาชุดแรก (w04, w08, w09, w13, w15)
│       ├── content/                  # ชุดเนื้อหาสไลด์/ใบเนื้อหา/ใบงานส่วนขยายรายหน่วย
│       ├── security-guard.js         # ระบบป้องกัน F12, คลิกขวา และแก้คะแนนบนหน้าเว็บ
│       ├── views/unit-workspace.js   # หน้า 3-Pillar Workspace + Smart Unit Switcher
│       ├── labs/                     # โมดูลกิจกรรมโต้ตอบรายสัปดาห์ (w01–w17)
│       └── app.js                    # Hash Router & Guided Course Hub
├── labs/                             # ลิงก์เดิมจาก v1.0 (อัปเกรด Wrapper รองรับ UI ใหม่)
├── package.json                      # สคริปต์รัน Playwright E2E Tests
├── playwright.config.mjs             # ค่าคอนฟิก Playwright
└── tests/                            # ชุดทดสอบอัตโนมัติ (E2E & Regression Security)
```

---

## วิธีทดสอบรันบนเครื่องและ GitHub Pages

### รันทดสอบในเครื่อง (Local Development & Preview)
```powershell
python -m http.server 8080
```
จากนั้นเปิดเบราว์เซอร์ไปที่ `http://127.0.0.1:8080/` (สามารถเปิดเทียบกับเวอร์ชันเดิมได้ที่ `http://127.0.0.1:8080/archive/v1.0-original/index.html`)

### รันชุดทดสอบอัตโนมัติ (Playwright E2E)
```powershell
npm test
```

### การเผยแพร่ผ่าน GitHub Pages
1. ตั้งค่า GitHub Repository **Settings → Pages → Build and deployment → Source: `Deploy from a branch`**
2. เลือก Branch **`main`** โฟลเดอร์ **`/ (root)`** (GitHub Pages จะอ่าน `index.html` และ `.nojekyll` โดยอัตโนมัติ)

---

*พัฒนาและเรียบเรียงโดย **คุณ ชนกันต์ แสงขัติย์** (Chanakan) — สาขาวิชาเทคโนโลยีสารสนเทศ วิทยาลัยเทคโนโลยีโปลิเทคนิคลานนา เชียงใหม่*
