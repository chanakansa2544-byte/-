/* ==========================================================================
   NetLab 21900-1005 — Core Computer Networks Glossary & Flashcards (48 Terms)
   8 Terms per Unit across Units 1–6 (ปวช.1 สาขาวิชาเทคโนโลยีสารสนเทศ)
   Author & Owner: คุณ ชนกันต์ แสงขัติย์ (Chanakan)
   วิทยาลัยเทคโนโลยีโปลิเทคนิคลานนา เชียงใหม่
   ========================================================================== */
(function (global) {
  'use strict';

  var NetLab = global.NetLab = global.NetLab || {};

  NetLab.GLOSSARY_TERMS = [
    /* ================= หน่วยที่ 1: พื้นฐานการสื่อสารข้อมูลและประเภทเครือข่าย (8 คำ) ================= */
    {
      id: 'term-01',
      unitId: 1,
      weekId: 'w01',
      term: 'Data Communication',
      thai: 'การสื่อสารข้อมูล',
      category: 'การสื่อสารข้อมูล',
      definition: 'กระบวนการถ่ายโอนหรือแลกเปลี่ยนข้อมูลดิจิทัลในรูปสัญญาณไฟฟ้า คลื่นวิทยุ หรือแสง จากผู้ส่งไปยังผู้รับผ่านสื่อกลาง โดยมีองค์ประกอบครบ 5 ประการ คือ ผู้ส่ง ผู้รับ ข่าวสาร สื่อกลาง และโพรโทคอล',
      example: 'นักศึกษาส่งไฟล์รายงาน .pdf จากโน้ตบุ๊กผ่าน Wi-Fi เข้าสู่ระบบส่งงาน LMS ด้วยโพรโทคอล HTTPS'
    },
    {
      id: 'term-02',
      unitId: 1,
      weekId: 'w01',
      term: 'Protocol',
      thai: 'โพรโทคอล (ข้อตกลงสื่อสาร)',
      category: 'การสื่อสารข้อมูล',
      definition: 'ชุดกฎเกณฑ์ ข้อตกลง และมาตรฐานที่ควบคุมรูปแบบ การส่ง การตรวจสอบความถูกต้อง และการตีความข้อมูลระหว่างอุปกรณ์ต้นทางและปลายทางให้เข้าใจตรงกัน',
      example: 'TCP/IP สำหรับเครือข่ายอินเทอร์เน็ต, HTTPS สำหรับเปิดเว็บไซต์เข้ารหัส และ IEEE 802.11 สำหรับ Wi-Fi'
    },
    {
      id: 'term-03',
      unitId: 1,
      weekId: 'w01',
      term: 'Simplex',
      thai: 'การสื่อสารทางเดียว',
      category: 'ทิศทางสื่อสาร',
      definition: 'ทิศทางการสื่อสารที่ข้อมูลไหลจากผู้ส่งไปยังผู้รับได้เพียงทางเดียวตลอดเวลา ฝั่งรับไม่สามารถส่งข้อมูลโต้ตอบกลับมาในช่องทางเดิมได้',
      example: 'จอโปรเจกเตอร์รับภาพจากเครื่องอาจารย์, คีย์บอร์ดส่งคำสั่งเข้า PC หรือเสียงประกาศตามสาย'
    },
    {
      id: 'term-04',
      unitId: 1,
      weekId: 'w01',
      term: 'Half-Duplex',
      thai: 'การสื่อสารสองทางผลัดกันส่ง',
      category: 'ทิศทางสื่อสาร',
      definition: 'ทิศทางการสื่อสารที่ส่งข้อมูลได้ทั้งสองทิศทาง แต่ต้องสลับกันส่งทีละฝั่งคนละช่วงเวลา หากส่งสวนทางกันพร้อมกันจะเกิดการชนกันของสัญญาณ (Collision)',
      example: 'วิทยุสื่อสาร Walkie-Talkie ที่ต้องกดปุ่มผลัดกันพูด หรือเครือข่าย LAN ยุคเก่าที่เชื่อมต่อผ่าน Hub'
    },
    {
      id: 'term-05',
      unitId: 1,
      weekId: 'w01',
      term: 'Full-Duplex',
      thai: 'การสื่อสารสองทางพร้อมกัน',
      category: 'ทิศทางสื่อสาร',
      definition: 'ทิศทางการสื่อสารที่อุปกรณ์ทั้งสองฝั่งสามารถส่งและรับข้อมูลสวนทางกันได้ในเวลาเดียวกันทันที เพราะแยกช่องทางส่ง (Tx) และช่องทางรับ (Rx) ออกจากกัน',
      example: 'การสนทนาวิดีโอคอล และการรับ-ส่งไฟล์ผ่านสาย UTP ที่เชื่อมต่อกับ Gigabit Switch ในห้องแล็บ'
    },
    {
      id: 'term-06',
      unitId: 1,
      weekId: 'w02',
      term: 'PAN / LAN / MAN / WAN',
      thai: 'ขอบเขตเครือข่ายตามระยะทาง',
      category: 'ขอบเขตเครือข่าย',
      definition: 'การจำแนกเครือข่ายจากเล็กไปใหญ่: PAN (1–10 ม. รอบตัวบุคคล), LAN (10 ม.–1 กม. ในห้อง/อาคาร), MAN (10–50 กม. ระดับเมือง) และ WAN (ไม่จำกัดระยะทาง เชื่อมข้ามประเทศ/โลก)',
      example: 'หูฟัง Bluetooth (PAN) ⊂ ห้องคอมพิวเตอร์ Switch (LAN) ⊂ CCTV เทศบาลเชียงใหม่ (MAN) ⊂ อินเทอร์เน็ต (WAN)'
    },
    {
      id: 'term-07',
      unitId: 1,
      weekId: 'w03',
      term: 'Peer-to-Peer (P2P)',
      thai: 'เครือข่ายแบบเท่าเทียมกัน',
      category: 'สถาปัตยกรรมเครือข่าย',
      definition: 'สถาปัตยกรรมที่คอมพิวเตอร์ทุกเครื่องมีฐานะเท่าเทียมกัน เป็นได้ทั้งผู้ให้บริการและผู้รับบริการในเครื่องเดียว เชื่อมกันในกลุ่ม WORKGROUP เหมาะกับองค์กรเล็กไม่เกิน 10 เครื่อง',
      example: 'ร้านกาแฟมีพีซี 3 เครื่องแชร์เครื่องพิมพ์ใบเสร็จและโฟลเดอร์เมนูร่วมกันโดยไม่ต้องซื้อเครื่อง Server แยก'
    },
    {
      id: 'term-08',
      unitId: 1,
      weekId: 'w03',
      term: 'Client-Server',
      thai: 'เครือข่ายแบบแม่ข่าย-ลูกข่าย',
      category: 'สถาปัตยกรรมเครือข่าย',
      definition: 'สถาปัตยกรรมที่มีเครื่องแม่ข่าย (Server) เป็นศูนย์กลางคอยเก็บข้อมูล ตรวจสิทธิ์ และให้บริการแก่เครื่องลูกข่าย (Client) ปลอดภัยและสำรองข้อมูลง่าย แต่ต้องระวังจุดล้มเหลวเดียว (SPOF)',
      example: 'บริษัทพนักงาน 50 คนใช้ File Server และ DNS/Web Server ศูนย์กลาง พร้อมกำหนดสิทธิ์รายแผนก'
    },

    /* ================= หน่วยที่ 2: สื่อกลาง อุปกรณ์เครือข่าย และเครือข่ายไร้สาย (8 คำ) ================= */
    {
      id: 'term-09',
      unitId: 2,
      weekId: 'w04',
      term: 'Network Topology',
      thai: 'โทโพโลยี (แผนผังเชื่อมต่อเครือข่าย)',
      category: 'โทโพโลยีและสื่อกลาง',
      definition: 'รูปแบบการจัดวางและเชื่อมโยงสายสัญญาณระหว่างอุปกรณ์ในเครือข่าย ได้แก่ Bus (สายแกนเดี่ยว), Star (รวมที่ Switch กลาง), Ring (วงแหวน Token) และ Mesh (โยงถึงกันทุกจุด)',
      example: 'ห้องปฏิบัติการคอมพิวเตอร์ใช้ Star Topology เพราะหากสายเครื่องที่ 1 ขาด เครื่องอื่นยังทำงานได้ปกติ'
    },
    {
      id: 'term-10',
      unitId: 2,
      weekId: 'w04',
      term: 'UTP / STP',
      thai: 'สายคู่บิดเกลียวแบบไม่มีชีลด์ / มีชีลด์',
      category: 'โทโพโลยีและสื่อกลาง',
      definition: 'สายทองแดง 4 คู่บิดเกลียวลดสัญญาณรบกวน เดินสายได้ระยะมาตรฐานไม่เกิน 100 เมตร โดย UTP ไม่มีแผ่นหุ้มใช้ในอาคารทั่วไป ส่วน STP มีฟอยล์โลหะหุ้มป้องกันคลื่น EMI จากเครื่องจักร',
      example: 'เดินสาย Cat6 (UTP) ในห้องเรียนระยะ 40 ม. และเลือก STP เมื่อเดินสายผ่านใกล้ตู้ไฟแรงสูงในโรงงาน'
    },
    {
      id: 'term-11',
      unitId: 2,
      weekId: 'w04',
      term: 'Fiber Optic',
      thai: 'สายใยแก้วนำแสง',
      category: 'โทโพโลยีและสื่อกลาง',
      definition: 'สายสื่อกลางที่ส่งข้อมูลด้วยสัญญาณแสงผ่านแกนแก้ว ทนทานต่อคลื่นแม่เหล็กไฟฟ้า (EMI) 100% ความเร็วสูงระดับ 10–100+ Gbps และส่งได้ไกลระดับหลายร้อยเมตรถึงหลายสิบกิโลเมตร',
      example: 'ลากสาย Fiber Optic เชื่อมตึกสำนักงานกับโกดังระยะ 500 เมตร (เกิน 100 ม. ของ UTP) เข้าหัว SC/LC'
    },
    {
      id: 'term-12',
      unitId: 2,
      weekId: 'w05',
      term: 'RJ-45 & T568B',
      thai: 'หัวต่อ 8 พินและมาตรฐานสี T568B',
      category: 'เข้าหัวสายและตู้แร็ค',
      definition: 'หัวเชื่อมต่อมาตรฐาน 8 พินของสาย UTP โดยมาตรฐาน T568B เรียงสีพิน 1–8 จากซ้ายไปขวาคือ ขาว-ส้ม, ส้ม, ขาว-เขียว, ฟ้า, ขาว-ฟ้า, เขียว, ขาว-น้ำตาล, น้ำตาล',
      example: 'เข้าหัวสายตรง (Straight-Through) แบบ T568B ทั้ง 2 ด้าน แล้วทดสอบด้วย Cable Tester ให้ไฟติด 1–8 ครบ'
    },
    {
      id: 'term-13',
      unitId: 2,
      weekId: 'w04',
      term: 'OSI Model',
      thai: 'แบบจำลอง OSI 7 Layers',
      category: 'สถาปัตยกรรมอ้างอิง',
      definition: 'มาตรฐานกลางของ ISO ที่แบ่งการสื่อสารเครือข่ายออกเป็น 7 ชั้น ตั้งแต่ L1 Physical (Bits), L2 Data Link (Frame), L3 Network (Packet), L4 Transport (Segment) จนถึง L5–L7 (Data)',
      example: 'ใช้ไล่ตรวจซ่อมจากล่างขึ้นบน: สายขาดดู L1, สวิตช์/MAC ดู L2, IP/Routing ดู L3, พอร์ตดู L4'
    },
    {
      id: 'term-14',
      unitId: 2,
      weekId: 'w06',
      term: 'MAC Address',
      thai: 'ที่อยู่ทางกายภาพของการ์ดแลน',
      category: 'อุปกรณ์เครือข่าย',
      definition: 'หมายเลขประจำตัวฮาร์ดแวร์ขนาด 48 บิต (เลขฐานสิบหก 12 หลัก เช่น A4-BB-6D-10-22-9F) ที่ฝังมาจากการ์ดแลน ใช้สื่อสารระดับ Layer 2 ภายในวง LAN เดียวกัน',
      example: 'ดูค่า Physical Address ของเครื่องด้วย ipconfig /all หรือดูตารางจับคู่ IP ↔ MAC ด้วยคำสั่ง arp -a'
    },
    {
      id: 'term-15',
      unitId: 2,
      weekId: 'w06',
      term: 'Switch',
      thai: 'สวิตช์เครือข่าย (Layer 2)',
      category: 'อุปกรณ์เครือข่าย',
      definition: 'อุปกรณ์ศูนย์กลางระดับ Layer 2 ที่จดจำ MAC Address ของเครื่องในแต่ละพอร์ต แล้วส่งเฟรมข้อมูลแบบเจาะจง (Unicast) ไปยังพอร์ตปลายทางแบบ Full-Duplex โดยไม่ชนกัน',
      example: 'ใช้ Catalyst 2960 Switch 24 พอร์ต เชื่อมต่อเครื่องคอมพิวเตอร์ในห้องแล็บแทน Hub รุ่นเก่า'
    },
    {
      id: 'term-16',
      unitId: 2,
      weekId: 'w06',
      term: 'Access Point (AP)',
      thai: 'จุดกระจายสัญญาณไร้สาย',
      category: 'เครือข่ายไร้สาย',
      definition: 'อุปกรณ์ที่เชื่อมต่อสาย LAN จาก Switch เพื่อแปลงสัญญาณออกเป็นคลื่นวิทยุ Wi-Fi (IEEE 802.11) ย่าน 2.4 GHz หรือ 5 GHz โดยกำหนดชื่อ SSID, ช่องสัญญาณ และความปลอดภัย WPA2/WPA3',
      example: 'ตั้งค่า SSID ชื่อ ITLab_Group01_WiFi ช่องสัญญาณ 2.4 GHz Ch 6 พร้อมเข้ารหัส WPA2-AES'
    },

    /* ================= หน่วยที่ 3: แบบจำลองเครือข่ายและโพรโทคอล (8 คำ) ================= */
    {
      id: 'term-17',
      unitId: 3,
      weekId: 'w07',
      term: 'TCP/IP Model',
      thai: 'แบบจำลอง TCP/IP 4 ชั้น',
      category: 'แบบจำลองและโพรโทคอล',
      definition: 'สถาปัตยกรรมเครือข่ายที่อินเทอร์เน็ตและระบบปฏิบัติการจริงใช้งาน มี 4 ชั้น ได้แก่ 4. Application (เทียบ OSI L5–L7), 3. Transport (L4), 2. Internet (L3) และ 1. Network Access (L1–L2)',
      example: 'ทั้ง Windows, Linux, สมาร์ตโฟน และเราเตอร์ใช้ชุดโพรโทคอล TCP/IP ในการรับ-ส่งแพ็กเก็ตทุกชนิด'
    },
    {
      id: 'term-18',
      unitId: 3,
      weekId: 'w07',
      term: 'Encapsulation & PDU',
      thai: 'การห่อหุ้มข้อมูลและหน่วยข้อมูล',
      category: 'แบบจำลองและโพรโทคอล',
      definition: 'กระบวนการเติมส่วนหัว (Header) กำกับทีละชั้นจากบนลงล่าง ทำให้หน่วยข้อมูล (PDU) เปลี่ยนลำดับเป็น Data → Segment → Packet → Frame → Bits ก่อนส่งออกสายสัญญาณ',
      example: 'เมื่อเปิดเว็บ HTTPS ข้อมูลจะถูกติด Port (:443), IP (Packet), MAC+FCS (Frame) แล้วแปลงเป็นบิต 0/1'
    },
    {
      id: 'term-19',
      unitId: 3,
      weekId: 'w07',
      term: 'TCP vs UDP',
      thai: 'โพรโทคอลชั้น Transport 2 แบบ',
      category: 'แบบจำลองและโพรโทคอล',
      definition: 'TCP จับมือ 3 ขั้น (SYN → SYN-ACK → ACK) ตรวจครบและส่งซ้ำเมื่อตกหล่นเหมาะกับเว็บ/โอนไฟล์ ส่วน UDP ส่งทันทีไม่รอตอบรับ หน่วงต่ำ เหมาะกับสตรีมสด วิดีโอคอล DNS และ DHCP',
      example: 'HTTPS (:443) และ SSH (:22) ใช้ TCP เพื่อความถูกต้อง 100% ส่วนวิดีโอคอลและเกมออนไลน์ใช้ UDP'
    },
    {
      id: 'term-20',
      unitId: 3,
      weekId: 'w07',
      term: 'Well-Known Port',
      thai: 'พอร์ตบริการมาตรฐาน (0–1023)',
      category: 'หมายเลขพอร์ตบริการ',
      definition: 'หมายเลขพอร์ตมาตรฐานสากลช่วง 0–1023 ที่จองให้บริการเครือข่ายหลัก ช่วยให้ระบบรู้ว่าต้องส่งแพ็กเก็ตเข้าโปรแกรมใด เช่น 20/21 FTP, 22 SSH, 23 Telnet, 53 DNS, 67/68 DHCP, 80 HTTP, 443 HTTPS',
      example: 'เปิดเว็บแล้วรัน netstat -an จะพบพอร์ตปลายทาง :443 อยู่ในสถานะ ESTABLISHED'
    },
    {
      id: 'term-21',
      unitId: 3,
      weekId: 'w08',
      term: 'IPv4 & Subnet Mask',
      thai: 'หมายเลข IPv4 (32 บิต) และมาสก์',
      category: 'IP Address & Subnetting',
      definition: 'ที่อยู่เชิงตรรกะ 32 บิต (4 Octets ค่า 0–255) ใช้คู่กับ Subnet Mask เพื่อแบ่งว่าส่วนใดคือ Network ID (ระบุวงเครือข่าย) และส่วนใดคือ Host ID (ระบุตัวเครื่อง)',
      example: 'IP 192.168.10.25 กับ Mask 255.255.255.0 (/24) มี Network ID คือ 192.168.10.0 และ Host ID คือ 25'
    },
    {
      id: 'term-22',
      unitId: 3,
      weekId: 'w08',
      term: 'CIDR & Subnetting',
      thai: 'การแบ่งเครือข่ายย่อยและสัญลักษณ์ /n',
      category: 'IP Address & Subnetting',
      definition: 'การขอยืมบิตฝั่ง Host (n บิต) มาแบ่งวงใหญ่เป็นหลายวงย่อย (2ⁿ วง) โดยได้จำนวนเครื่องใช้งานจริง 2ʰ − 2 ต่อวง และขนาดบล็อก = 256 − ค่า Mask ชุดท้าย (เช่น /26 มี Block = 64 ใช้ได้วงละ 62 IP)',
      example: 'แบ่ง 192.168.10.0/24 เป็น /26 ได้ 4 วง คือ .0–.63, .64–.127, .128–.191 และ .192–.255'
    },
    {
      id: 'term-23',
      unitId: 3,
      weekId: 'w08',
      term: 'NAT & Private IP',
      thai: 'ไอพีภายใน (RFC 1918) และการแปลง NAT',
      category: 'IP Address & Subnetting',
      definition: 'Private IP (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) ใช้ฟรีใน LAN แต่ออกเน็ตตรงไม่ได้ ต้องให้ Router ทำ NAT (Network Address Translation) แปลงเป็น Public IP ก่อนออกอินเทอร์เน็ต',
      example: 'เครื่องในห้องแล็บใช้ 192.168.1.x วิ่งผ่าน Router ทำ NAT ออกสู่ Public IP เพียงเส้นเดียว'
    },
    {
      id: 'term-24',
      unitId: 3,
      weekId: 'w09',
      term: 'APIPA, Loopback & IPv6',
      thai: 'ไอพีพิเศษ 169.254.x.x / 127.0.0.1 และ IPv6',
      category: 'การวินิจฉัยและ IPv6',
      definition: 'Loopback (127.0.0.1) ใช้ทดสอบการ์ดแลนตนเองด้วย ping, APIPA (169.254.x.x) คือไอพีฉุกเฉินเมื่อขอ DHCP ไม่สำเร็จ ส่วน IPv6 (128 บิต) ย่อรูปโดยตัด 0 นำหน้าและยุบ :: ได้เพียง 1 ครั้ง',
      example: 'ตรวจ ipconfig พบ 169.254.44.19 แปลว่าติดต่อ DHCP Server ไม่ได้ และ ::1 คือ Loopback ของ IPv6'
    },

    /* ================= หน่วยที่ 4: ระบบปฏิบัติการเครือข่ายและการบริหารจัดการระบบ (8 คำ) ================= */
    {
      id: 'term-25',
      unitId: 4,
      weekId: 'w11',
      term: 'Network OS (NOS)',
      thai: 'ระบบปฏิบัติการเครือข่าย',
      category: 'ระบบปฏิบัติการเครือข่าย',
      definition: 'ระบบปฏิบัติการที่ออกแบบมาเพื่อบริหารจัดการทรัพยากรเครือข่าย บัญชีผู้ใช้ สิทธิ์ความปลอดภัย และบริการเซิร์ฟเวอร์ (Active Directory, DHCP, DNS, File/Web Server) ให้แก่เครื่องลูกข่าย',
      example: 'Windows Server 2022 และ Ubuntu Server / Red Hat Enterprise Linux'
    },
    {
      id: 'term-26',
      unitId: 4,
      weekId: 'w11',
      term: 'Hypervisor',
      thai: 'ซอฟต์แวร์จำลองเครื่องเสมือน',
      category: 'Virtualization',
      definition: 'ชั้นซอฟต์แวร์หรือเฟิร์มแวร์ที่สร้างและจัดการ Virtual Machine (VM) โดย Type-1 รันบนฮาร์ดแวร์ตรง (ESXi/Proxmox) ส่วน Type-2 รันบน Host OS (VirtualBox/VMware Workstation) โดยต้องเปิด VT-x/AMD-V',
      example: 'ติดตั้ง Ubuntu Server และ Windows Server บน Oracle VirtualBox เพื่อทดลองทำแล็บในห้องเรียน'
    },
    {
      id: 'term-27',
      unitId: 4,
      weekId: 'w11',
      term: 'Bridged vs NAT Mode',
      thai: 'โหมดการ์ดแลนเสมือนของ VM',
      category: 'Virtualization',
      definition: 'Bridged Adapter ทำให้ VM เสมือนต่อ Switch จริงได้ IP วงเดียวกับ LAN ภายนอกติดต่อเข้ามาได้ ส่วน NAT ออกเน็ตผ่าน Host ได้แต่ข้างนอกเข้าถึง VM ตรงไม่ได้ (และ Host-Only คุยเฉพาะ Host↔VM)',
      example: 'เมื่อต้องการให้ VM ทำหน้าที่เป็น Web/DHCP Server ให้เพื่อนในห้องทดสอบ ต้องตั้ง Network Mode เป็น Bridged'
    },
    {
      id: 'term-28',
      unitId: 4,
      weekId: 'w12',
      term: 'NTFS Effective Permission',
      thai: 'สิทธิ์แท้จริงระหว่าง Share ∩ NTFS',
      category: 'การจัดการสิทธิ์และไฟล์',
      definition: 'เมื่อเข้าถึงโฟลเดอร์แชร์บน Windows ผ่านเครือข่าย ระบบจะนำ Share Permissions มาตัดรวมกับ NTFS Permissions แล้วเลือกสิทธิ์ที่เข้มงวดที่สุด (Most Restrictive) โดย Explicit Deny ชนะ Allow เสมอ',
      example: 'ตั้ง Share = Everyone: Full Control แต่ NTFS = Read Only ผลลัพธ์สิทธิ์สุทธิผ่านเครือข่ายคือ Read Only'
    },
    {
      id: 'term-29',
      unitId: 4,
      weekId: 'w12',
      term: 'Linux chmod',
      thai: 'การกำหนดสิทธิ์ไฟล์บน Linux (r/w/x)',
      category: 'การจัดการสิทธิ์และไฟล์',
      definition: 'คำสั่งกำหนดสิทธิ์ให้ Owner, Group และ Others บน Linux โดยแทนค่าตัวเลขฐานแปด Read (r) = 4, Write (w) = 2, Execute (x) = 1 รวมเป็นรหัส 3 หลัก',
      example: 'chmod 755 script.sh ให้เจ้าของทำได้ทุกอย่าง (4+2+1=7) ส่วนกลุ่มและผู้อื่นอ่านและรันได้ (4+1=5)'
    },
    {
      id: 'term-30',
      unitId: 4,
      weekId: 'w13',
      term: 'DHCP (DORA)',
      thai: 'บริการแจก IP อัตโนมัติ (UDP 67/68)',
      category: 'บริการเครือข่าย',
      definition: 'โพรโทคอลแจก IP, Subnet Mask, Gateway (Option 003) และ DNS (Option 006) อัตโนมัติผ่าน 4 ขั้นตอน DORA: Discover → Offer → Request → Acknowledge พร้อมกันช่วง Exclusion Range ไว้ให้ Server/Router',
      example: 'รัน ipconfig /release แล้ว ipconfig /renew เพื่อสั่งให้ Client ทำ DORA ขอเช่า IP ใหม่จาก DHCP Server'
    },
    {
      id: 'term-31',
      unitId: 4,
      weekId: 'w13',
      term: 'DNS Server',
      thai: 'ระบบแปลงชื่อโดเมนเป็น IP (Port 53)',
      category: 'บริการเครือข่าย',
      definition: 'ระบบฐานข้อมูลแบบลำดับชั้น (Root → TLD → Authoritative) ทำหน้าที่แปลงชื่อโดเมน (FQDN) เป็น IP ใน Forward Zone (A, AAAA, CNAME, MX) และแปลง IP กลับเป็นชื่อใน Reverse Zone (PTR)',
      example: 'สร้าง A Record ให้ server01.polithai.lan ชี้ไปที่ 192.168.10.100 และ CNAME ให้ www.polithai.lan'
    },
    {
      id: 'term-32',
      unitId: 4,
      weekId: 'w13',
      term: 'nslookup',
      thai: 'คำสั่งตรวจสอบระเบียน DNS',
      category: 'บริการเครือข่าย',
      definition: 'คำสั่ง CLI บน Windows และ Linux ใช้สอบถามและตรวจสอบผลตอบกลับจาก DNS Server ทั้งแบบ Forward Lookup (ชื่อ → IP) และ Reverse Lookup (IP → ชื่อ)',
      example: 'พิมพ์ nslookup www.polithai.lan เพื่อตรวจว่า DNS Server ตอบ IP ถูกต้องหรือไม่หลังล้างแคชด้วย ipconfig /flushdns'
    },

    /* ================= หน่วยที่ 5: การออกแบบระบบเครือข่ายและการจัดการความปลอดภัย (8 คำ) ================= */
    {
      id: 'term-33',
      unitId: 5,
      weekId: 'w14',
      term: 'SOHO LAN',
      thai: 'เครือข่ายสำนักงานขนาดเล็ก/โฮมออฟฟิศ',
      category: 'การออกแบบเครือข่าย',
      definition: 'เครือข่ายสำหรับบ้านพักหรือสำนักงาน 5–25 เครื่อง ที่ออกแบบตามกฎวิศวกรรม: เดินสาย UTP ไม่เกิน 100 เมตร/ช่วง และเผื่อพอร์ต Switch กับช่วง IP สำรองไว้อย่างน้อย 30%',
      example: 'มีจุดต่อสาย 15 จุด เผื่อ 30% = 15 × 1.3 = 19.5 พอร์ต จึงต้องเลือก Switch ขนาด 24 พอร์ต'
    },
    {
      id: 'term-34',
      unitId: 5,
      weekId: 'w14',
      term: 'Physical vs Logical Diagram',
      thai: 'ผังกายภาพเทียบผังเชิงตรรกะ',
      category: 'การออกแบบเครือข่าย',
      definition: 'Physical Diagram แสดงแปลนห้อง ตู้ Rack 19", Patch Panel, ระยะสาย (เมตร) และจุด PoE AP สำหรับช่างเดินสาย ส่วน Logical Diagram แสดง IP, Mask, Gateway, VLAN และชื่อพอร์ตสำหรับผู้ดูแลระบบ',
      example: 'ระบุตำแหน่ง Rack ตู้ 9U บน Physical Diagram และระบุ VLAN 10 (192.168.10.0/24) ที่พอร์ต G0/0 บน Logical Diagram'
    },
    {
      id: 'term-35',
      unitId: 5,
      weekId: 'w14',
      term: 'Cisco Packet Tracer',
      thai: 'โปรแกรมจำลองเครือข่าย Cisco',
      category: 'การออกแบบและจำลอง',
      definition: 'ซอฟต์แวร์จำลองระบบเครือข่ายที่ใช้ออกแบบผัง เลือกสาย Straight-Through/Crossover ตั้งค่า Cisco IOS CLI (enable → conf t → int → no shut) และดูการเดินทางของแพ็กเก็ตใน Simulation Mode',
      example: 'ส่ง Simple PDU (ICMP) จาก PC0 ข้าม Router0 ไป Server0 ครั้งแรกอาจ Failed เพราะ ARP จากนั้นครั้งที่ 2 Successful'
    },
    {
      id: 'term-36',
      unitId: 5,
      weekId: 'w14',
      term: 'Link-LED (STP / Down)',
      thai: 'ไฟสถานะลิงก์บนอุปกรณ์เครือข่าย',
      category: 'การออกแบบและจำลอง',
      definition: 'ไฟสถานะใน Packet Tracer และอุปกรณ์จริง: เขียว = ลิงก์ Up พร้อมส่งข้อมูล, ส้มกะพริบ = พอร์ต Switch กำลังตรวจ Spanning Tree (STP ~30 วินาที), แดง = ลิงก์ Down (เช่น พอร์ต Router ยังไม่สั่ง no shutdown)',
      example: 'เห็นไฟสามเหลี่ยมสีแดงระหว่าง Switch กับ Router ให้เข้า Router พิมพ์ interface g0/0 แล้วสั่ง no shutdown'
    },
    {
      id: 'term-37',
      unitId: 5,
      weekId: 'w15',
      term: 'Firewall ACL',
      thai: 'กฎคัดกรองแพ็กเก็ตของไฟร์วอลล์',
      category: 'ความปลอดภัยเครือข่าย',
      definition: 'รายการกฎควบคุมทราฟฟิกเข้า-ออก (Inbound/Outbound) ที่ตรวจ 5-Tuple และประมวลผลแบบ Top-Down First-Match โดยปิดท้ายด้วย Implicit DENY (ไม่อนุญาตสิ่งใดเลยยกเว้นที่เปิดไว้)',
      example: 'ตั้งกฎ #10 ALLOW Any → DMZ TCP 443 และปิดกั้นพอร์ตเสี่ยง TCP 23 (Telnet) และ TCP 445 (SMB)'
    },
    {
      id: 'term-38',
      unitId: 5,
      weekId: 'w15',
      term: 'DMZ (Demilitarized Zone)',
      thai: 'เขตกันชนสำหรับเซิร์ฟเวอร์สาธารณะ',
      category: 'ความปลอดภัยเครือข่าย',
      definition: 'โซนเครือข่ายกึ่งกลางระหว่าง Untrusted WAN กับ Trusted LAN ใช้ติดตั้ง Web/Mail Server ที่ต้องรับผู้ใช้ภายนอก โดยตั้งกฎอนุญาต WAN → DMZ เฉพาะพอร์ตจำเป็น และห้าม DMZ → LAN โดยเด็ดขาด',
      example: 'เปิด WAN → DMZ พอร์ต TCP 443 (HTTPS) แต่ตั้งกฎ DENY DMZ → LAN เพื่อกันแฮกเกอร์เจาะเข้าฐานข้อมูลภายใน'
    },
    {
      id: 'term-39',
      unitId: 5,
      weekId: 'w15',
      term: 'Phishing',
      thai: 'การหลอกลวงขโมยข้อมูลด้วยลิงก์ปลอม',
      category: 'ภัยคุกคามทางไซเบอร์',
      definition: 'ภัยคุกคามแบบ Social Engineering ที่ปลอมอีเมล SMS หรือหน้าเว็บ URL คล้ายของจริง พร้อมสร้างความเร่งด่วนเพื่อหลอกให้กรอกรหัสผ่านหรือ OTP ป้องกันได้ด้วยการตรวจโดเมนหลักและเปิด 2FA',
      example: 'URL หลอก https://login-bank.com.attacker.xyz มีโดเมนหลักที่แท้จริงคือ attacker.xyz ไม่ใช่ bank.com'
    },
    {
      id: 'term-40',
      unitId: 5,
      weekId: 'w15',
      term: 'WPA2 / WPA3',
      thai: 'มาตรฐานการเข้ารหัส Wi-Fi ปลอดภัย',
      category: 'ความปลอดภัยไร้สาย',
      definition: 'มาตรฐานความปลอดภัย Wi-Fi ที่ปลอดภัย: WPA2-PSK ใช้ AES-CCMP และ WPA3-SAE (Dragonfly) กันการดักจับไปสุ่มเดารหัสแบบ Offline พร้อมแนวทาง Hardening ปิด WPS และแยก Guest Wi-Fi',
      example: 'เลิกใช้ WEP และ WPA-TKIP โดยปรับเราเตอร์เป็น WPA3/WPA2-AES ตั้งรหัส 12+ ตัวอักษร และปิดปุ่ม WPS'
    },

    /* ================= หน่วยที่ 6: การค้นหาข้อมูลและการประยุกต์ใช้ (8 คำ) ================= */
    {
      id: 'term-41',
      unitId: 6,
      weekId: 'w16',
      term: 'Search Operators',
      thai: 'ตัวดำเนินการสืบค้นข้อมูลขั้นสูง',
      category: 'การสืบค้นสารสนเทศ',
      definition: 'คำสั่งพิเศษในการสืบค้นข้อมูลเทคนิคให้แม่นยำและคัดกรองผลลัพธ์ที่ไม่เกี่ยวข้องออก ได้แก่ site: (เจาะจงโดเมน), filetype: (ระบุนามสกุลไฟล์), "..." (ตรงตัวทุกคำ) และ - (ตัดคำออก)',
      example: 'ค้นหาคู่มือสวิตช์ทางการด้วยคำสั่ง site:cisco.com filetype:pdf "Catalyst 2960" datasheet'
    },
    {
      id: 'term-42',
      unitId: 6,
      weekId: 'w16',
      term: 'CRAAP Test',
      thai: 'เกณฑ์ประเมินความน่าเชื่อถือสารสนเทศ 5 ด้าน',
      category: 'การสืบค้นสารสนเทศ',
      definition: 'เกณฑ์คัดกรองความน่าเชื่อถือของแหล่งข้อมูล 5 ประการ ได้แก่ Currency (ความทันสมัย), Relevance (ตรงประเด็น), Authority (ความน่าเชื่อถือผู้เขียน/ผู้ผลิต), Accuracy (ความถูกต้องมีหลักฐาน) และ Purpose (วัตถุประสงค์)',
      example: 'เปรียบเทียบเอกสาร Official Documentation จาก Microsoft/Cisco (.pdf) กับกระทู้ทั่วไปก่อนนำคำสั่งมาใช้หน้างาน'
    },
    {
      id: 'term-43',
      unitId: 6,
      weekId: 'w16',
      term: 'Cloud (IaaS / PaaS / SaaS)',
      thai: 'รูปแบบบริการคลาวด์คอมพิวติง 3 ระดับ',
      category: 'Cloud & Backup',
      definition: 'การแบ่งหน้าที่รับผิดชอบบนคลาวด์: IaaS เช่าโครงสร้างพื้นฐาน (VM/Network เช่น AWS EC2), PaaS เช่าแพลตฟอร์มรันโค้ด/ฐานข้อมูล (App Engine) และ SaaS ใช้ซอฟต์แวร์สำเร็จรูปผ่านเว็บ (Google Workspace/M365)',
      example: 'ใช้ Google Drive / OneDrive (SaaS) แชร์เอกสารแบบกำหนดสิทธิ์ Viewer, Commenter หรือ Editor'
    },
    {
      id: 'term-44',
      unitId: 6,
      weekId: 'w16',
      term: '3-2-1 Backup Rule',
      thai: 'กฎมาตรฐานสำรองข้อมูล 3-2-1',
      category: 'Cloud & Backup',
      definition: 'หลักการสำรองข้อมูลเพื่อป้องกันข้อมูลสูญหายจากฮาร์ดดิสก์พังหรือ Ransomware: เก็บข้อมูลอย่างน้อย 3 ชุด, บนสื่อบันทึกต่างชนิดกัน 2 ประเภท และมีอย่างน้อย 1 ชุดเก็บไว้นอกสถานที่ (Off-site / Cloud)',
      example: 'ไฟล์งานบน PC (ชุด 1) + สำเนาบน NAS/External HDD (ชุด 2) + ซิงก์ขึ้น Cloud Storage พร้อมเปิด Version History (ชุด 3)'
    },
    {
      id: 'term-45',
      unitId: 6,
      weekId: 'w16',
      term: 'Ransomware',
      thai: 'มัลแวร์เข้ารหัสข้อมูลเรียกค่าไถ่',
      category: 'Cloud & Backup',
      definition: 'มัลแวร์ที่เข้ารหัสไฟล์งานบนเครื่องและโฟลเดอร์แชร์ (เช่น เปลี่ยนนามสกุล .locked) เพื่อบีบให้เหยื่อจ่ายเงินค่าไถ่ รับมือโดยตัดเครือข่ายทันที ไม่จ่ายค่าไถ่ และกู้ไฟล์สะอาดจากสำเนา 3-2-1',
      example: 'ปิดพอร์ต TCP 445 (SMB) บน Firewall จากภายนอก และกู้ไฟล์เวอร์ชันก่อนติดเชื้อจาก Cloud Version History'
    },
    {
      id: 'term-46',
      unitId: 6,
      weekId: 'w17',
      term: 'IoT & Edge Computing',
      thai: 'อินเทอร์เน็ตของสรรพสิ่งและการประมวลผลขอบเครือข่าย',
      category: 'แนวโน้มเทคโนโลยีเครือข่าย',
      definition: 'IoT คือเครือข่ายเซ็นเซอร์และอุปกรณ์อัจฉริยะที่สื่อสารอัตโนมัติ ส่วน Edge Computing คือการประมวลผลข้อมูลใกล้จุดกำเนิดข้อมูลทันทีเพื่อลดความหน่วง (Latency) ร่วมกับ 5G/6G, Wi-Fi 7 และ SDN',
      example: 'กล้อง AI นับรถและเซ็นเซอร์โรงเรือนเกษตรอัจฉริยะประมวลผลที่ Gateway หน้างานก่อนส่งสรุปขึ้น Cloud'
    },
    {
      id: 'term-47',
      unitId: 6,
      weekId: 'w17',
      term: 'พ.ร.บ.คอมพิวเตอร์ฯ (พ.ศ. 2560)',
      thai: 'กฎหมายว่าด้วยการกระทำความผิดเกี่ยวกับคอมพิวเตอร์',
      category: 'กฎหมายและจรรยาบรรณไอที',
      definition: 'กฎหมายไทยที่กำหนดความผิดและบทลงโทษด้านไซเบอร์ เช่น มาตรา 5 (เข้าถึงระบบโดยมิชอบ), มาตรา 7 (เข้าถึงข้อมูลโดยมิชอบ), มาตรา 9–10 (แก้ไขทำลาย/รบกวนข้อมูลผู้อื่น) และมาตรา 11 (ส่งสแปมรบกวนระบบ)',
      example: 'แอดมินนำรหัสผ่านไปเปิดอ่านและคัดลอกไฟล์เงินเดือนผู้บริหารโดยไม่มีหน้าที่รับผิดชอบ เข้าข่ายความผิดตามกฎหมาย'
    },
    {
      id: 'term-48',
      unitId: 6,
      weekId: 'w17',
      term: 'PAPA Ethics',
      thai: 'จรรยาบรรณวิชาชีพไอที 4 หลัก (PAPA)',
      category: 'กฎหมายและจรรยาบรรณไอที',
      definition: 'กรอบจริยธรรมสารสนเทศ 4 ประการที่ช่างเทคนิคเครือข่ายต้องยึดถือ: Privacy (ความเป็นส่วนตัว), Accuracy (ความถูกต้องของข้อมูล), Property (ทรัพย์สินและลิขสิทธิ์) และ Accessibility (สิทธิ์การเข้าถึงข้อมูลอย่างเป็นธรรม)',
      example: 'ผู้ดูแลระบบไม่เปิดดูไฟล์ส่วนตัวของผู้ใช้งานแม้จะมีสิทธิ์ Admin และไม่ติดตั้งซอฟต์แวร์ละเมิดลิขสิทธิ์'
    }
  ];
})(window);
