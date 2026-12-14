# ศูนย์รวมสื่อโต้ตอบออนไลน์ — 21900-1005 เครือข่ายคอมพิวเตอร์

เว็บไซต์รวบรวมสื่อการสอนแบบโต้ตอบ (HTML/CSS/JS) สำหรับนักเรียน ปวช.1 สาขาวิชาเทคโนโลยีสารสนเทศ

## โครงสร้างไฟล์

```text
network-lab-site/
├── index.html                      # หน้าแรก (พอร์ทัลรวมสื่อทั้งหมด)
├── .nojekyll                       # บอก GitHub Pages ให้แสดงไฟล์ HTML ตรงๆ
├── README.md
└── labs/
    ├── w08-binary-subnet.html      # สัปดาห์ที่ 8: สวิตช์ฐานสอง & แยกวง Subnet
    ├── w09-ipv6-cli-lab.html       # สัปดาห์ที่ 9–10: IPv6 & CLI กู้เน็ต
    ├── w13-dhcp-dns.html           # สัปดาห์ที่ 13: DHCP (D-O-R-A) & DNS
    └── w15-firewall-phishing.html  # สัปดาห์ที่ 15: Firewall Rules & Phishing
```

## วิธีนำขึ้น GitHub Pages (ไม่ต้องลง Git ก็ทำได้)

1. เข้าเว็บ [github.com](https://github.com) แล้วสร้าง Repository ใหม่ (ตั้งเป็น **Public** เช่นชื่อ `network-labs`)
2. ในหน้า Repository ใหม่ กดลิงก์ **uploading an existing file**
3. ลากไฟล์และโฟลเดอร์ทั้งหมด **ข้างใน** `network-lab-site/` (`index.html`, `.nojekyll`, `README.md`, โฟลเดอร์ `labs`) ไปวาง แล้วกด **Commit changes**
4. ไปที่แท็บ **Settings** → เมนู **Pages** ด้านซ้าย
5. ตรง **Build and deployment → Source** เลือก `Deploy from a branch` และเลือก Branch `main` โฟลเดอร์ `/ (root)` แล้วกด **Save**
6. รอประมาณ 1–2 นาที จะได้ลิงก์ออนไลน์รูปแบบ `https://<ชื่อผู้ใช้>.github.io/network-labs/` นำไปแชร์หรือทำ QR Code ให้นักเรียนเปิดได้ทันที

## วิธีเพิ่มสื่อการสอนใหม่ในอนาคต

1. นำไฟล์ `.html` สื่อใหม่ไปวางในโฟลเดอร์ `labs/` (แนะนำตั้งชื่อไฟล์เป็นภาษาอังกฤษ เช่น `w11-routing.html`)
2. เปิดไฟล์ `index.html` แล้วเพิ่มรายการใหม่ 1 ก้อนในตัวแปร `const LABS = [...]`
3. อัปโหลดไฟล์ใหม่และ `index.html` ขึ้น GitHub — เว็บจะอัปเดตอัตโนมัติใน 1 นาที
