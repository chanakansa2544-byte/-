# แพลตฟอร์มสื่อการสอนอีเลิร์นนิง — รายวิชา 21900-1005 เครือข่ายคอมพิวเตอร์

เว็บไซต์สื่อการสอนแบบโต้ตอบในรูปแบบ **E-Learning 3 เสาหลัก (Slides ↔ Study & Self-Check Worksheet ↔ Interactive Lab)** สำหรับนักศึกษาระดับ ปวช.1 สาขาวิชาเทคโนโลยีสารสนเทศ เพื่อใช้ประกอบการจัดการเรียนการสอนและงานวิจัยในชั้นเรียน (Classroom Action Research)

**เจ้าของผลงานและผู้วิจัย:** **คุณ ชนกันต์ แสงขัติย์** (Chanakan) — สาขาวิชาเทคโนโลยีสารสนเทศ วิทยาลัยเทคโนโลยีโปลิเทคนิคลานนา เชียงใหม่  
**GitHub Repository:** `https://github.com/chanakansa2544-byte/-.git`

---

## จุดเด่นของเวอร์ชัน `v2.0.0-demo`

1. **รูปแบบการเรียนรู้ 3 เสาหลักเชื่อมถึงกันในทุกหน่วยสาธิต:**
   - **สไลด์บทเรียน (`Slides`):** สรุปแนวคิดสำคัญอ่านง่าย รองรับปุ่มนำทางและคีย์บอร์ดซ้าย/ขวา
   - **ใบเนื้อหาและใบงานตรวจคำตอบ (`Study & Worksheet`):** อ่านทบทวนใบเนื้อหา ตอบคำถามใบงาน และกดตรวจผลคะแนนพร้อมเฉลยทันทีแบบ In-Memory
   - **ห้องแล็บโต้ตอบ (`Interactive Lab`):** ทดลองปรับค่า/จำลองระบบจริง พร้อมแถบ **`ยังไม่เข้าใจ? เปิดสไลด์หรือใบเนื้อหาทบทวนได้เลย`** เชื่อมไป-กลับได้ใน 1 คลิก
2. **หน่วยสาธิตที่เปิดใช้งานจริง 5 หน่วย (ครอบคลุม 6 สัปดาห์เรียน):**
   - **`w04` (สัปดาห์ที่ 4 — ใหม่):** OSI 7-Layer Stack & PDU Builder + Media/Topology Advisor
   - **`w08` (สัปดาห์ที่ 8):** 8-Bit Binary Switchboard + IP Inspector + Live Subnet Splitter (`/24–/30`) + ตัวสุ่มเลขที่/จับเวลา
   - **`w09` (สัปดาห์ที่ 9–10):** IPv6 2-Rule Studio + Windows `ncpa.cpl` + CLI Terminal (`ipconfig`/`ping`/`tracert`) + ภารกิจ Break-Fix 4 เคส
   - **`w13` (สัปดาห์ที่ 13):** DHCP Scope & DORA Animator + Lease Table + Live `nslookup` & DNS Record Editor + ตัวสุ่มเลขที่/จับเวลา
   - **`w15` (สัปดาห์ที่ 15):** Top-Down Firewall Filter Rules & Packet Launcher + Phishing URL Forensics 5 เคส + ตัวสุ่มเลขที่/จับเวลา
3. **โครงสร้างหลักสูตรครบ 17 สัปดาห์ (`#/roadmap`):** แสดงแผนการสอนทั้ง 6 หน่วยการเรียนรู้ 17 สัปดาห์ (+ สอบสัปดาห์ที่ 18) อ้างอิงประมวลรายวิชาและแผนทฤษฎีจริง
4. **Design System ใหม่ & Responsive Mobile (`390x844`):** ธีมเริ่มต้น Light Mode อ่านสบายตา + ปุ่มสลับ Dark Lab Mode, Vector SVG Icons และไม่มีองค์ประกอบล้นหน้าจอบนมือถือ
5. **ใช้งานได้ทันทีโดยไม่ต้องล็อกอิน (ขอบเขต R3):** ระบบล็อกอินและการเก็บข้อมูลผู้เรียนรายบุคคลถูกจัดวางไว้เป็นแผนพัฒนาเฟส 2 (`v3.0.0`) อย่างชัดเจน

---

## โครงสร้างไฟล์และการแยกเวอร์ชัน

```text
เว็ปสื่อการสอน/
├── index.html                        # หน้าแอปหลัก E-Learning SPA (v2.0.0-demo)
├── .nojekyll                         # กำหนดให้ GitHub Pages เสิร์ฟไฟล์ Static ตรงๆ
├── .gitignore                        # ยกเว้น node_modules/, playwright-report/, test-results/
├── DEVELOPMENT_PLAN.md               # แผนการพัฒนาต่อฉบับสมบูรณ์ครบ 17 สัปดาห์ + แผนเฟส 2
├── DEMO_SUMMARY.md                   # สรุปเปรียบเทียบ v1.0 vs v2.0-demo vs แผนในอนาคต
├── CHANGELOG.md                      # ประวัติการเปลี่ยนแปลงทุกเวอร์ชัน
├── PATCH_NOTES/
│   ├── v1.0.0.md                     # แพตช์โน้ตเวอร์ชันต้นฉบับ (3c9fec8f)
│   └── v2.0.0-demo.md                # แพตช์โน้ตเวอร์ชันตัวอย่าง v2.0.0-demo
├── archive/
│   └── v1.0-original/                # สำเนาโค้ดต้นฉบับ v1.0.0 (7 ไฟล์ ไม่แก้ไข)
├── assets/
│   ├── css/
│   │   ├── tokens.css                # Design Tokens (สี, ฟอนต์, ระยะ, Dark/Light Mode)
│   │   └── app.css                   # Layout & Responsive Components
│   └── js/
│       ├── icons.js                  # Bootstrap window.NetLab, SVG Icons, Theme & escapeHtml
│       ├── course-data.js            # ข้อมูลหลักสูตร 6 หน่วย 17 สัปดาห์ & แผนเฟส 2
│       ├── demo-content.js           # เนื้อหาสไลด์, ใบเนื้อหา, ใบงาน + เฉลย 5 หน่วยสาธิต
│       ├── app.js                    # Hash Router & Application Shell
│       ├── views/
│       │   └── unit-workspace.js     # หน้า 3-Pillar Workspace (Slides / Study / Lab)
│       └── labs/                     # โมดูลกิจกรรมโต้ตอบ w04, w08, w09, w13, w15
├── labs/                             # ลิงก์เดิมจาก v1.0 (อัปเกรด Wrapper รองรับ UI ใหม่)
│   ├── w08-binary-subnet.html
│   ├── w09-ipv6-cli-lab.html
│   ├── w13-dhcp-dns.html
│   └── w15-firewall-phishing.html
├── package.json                      # สคริปต์รัน Playwright E2E Tests
├── playwright.config.mjs             # ค่าคอนฟิก Playwright
└── tests/
    └── e2e.spec.mjs                  # ชุดทดสอบอัตโนมัติ (Desktop 1440px & Mobile 390px)
```

---

## เอกสารประกอบโครงการและแพตช์โน้ต

- **แผนการพัฒนาต่อครบ 17 สัปดาห์และแผนเฟส 2:** [`DEVELOPMENT_PLAN.md`](./DEVELOPMENT_PLAN.md)
- **สรุปสิ่งที่พัฒนาใน Demo v2.0 เทียบกับแผน:** [`DEMO_SUMMARY.md`](./DEMO_SUMMARY.md)
- **ประวัติเวอร์ชันทั้งหมด:** [`CHANGELOG.md`](./CHANGELOG.md)
- **Patch Note `v1.0.0` (ต้นฉบับ):** [`PATCH_NOTES/v1.0.0.md`](./PATCH_NOTES/v1.0.0.md)
- **Patch Note `v2.0.0-demo` (เดโมปัจจุบัน):** [`PATCH_NOTES/v2.0.0-demo.md`](./PATCH_NOTES/v2.0.0-demo.md)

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

### การเผยแพร่บน GitHub Pages
1. ตั้งค่า GitHub Repository **Settings → Pages → Build and deployment → Source: `Deploy from a branch`**
2. เลือก Branch **`main`** โฟลเดอร์ **`/ (root)`** (GitHub Pages จะอ่าน `index.html` และ `.nojekyll` โดยอัตโนมัติ)
3. โค้ดต้นฉบับเดิมยังคงถูกเก็บรักษาแยกไว้ทั้งใน Branch/Tag **`v1.0-original` / `v1.0.0-original`** และโฟลเดอร์ `archive/v1.0-original/`

---

*พัฒนาและเรียบเรียงโดย **คุณ ชนกันต์ แสงขัติย์** (Chanakan) — สาขาวิชาเทคโนโลยีสารสนเทศ วิทยาลัยเทคโนโลยีโปลิเทคนิคลานนา เชียงใหม่*
