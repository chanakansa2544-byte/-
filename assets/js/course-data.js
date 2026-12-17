/* ==========================================================================
   NetLab Course Curriculum Data (21900-1005 เครือข่ายคอมพิวเตอร์)
   Grounded in ประมวลรายวิชา_ปรับแก้แล้ว.docx & แผนทฤษฎี สัปดาห์ที่ 1-17
   Owner: คุณ ชนกันต์ แสงขัติย์ (Chanakan)
   ========================================================================== */
(function (global) {
  'use strict';

  var NetLab = global.NetLab = global.NetLab || {};

  NetLab.COURSE_META = {
    code: '21900-1005',
    titleTh: 'เครือข่ายคอมพิวเตอร์',
    titleEn: 'Computer Network',
    level: 'ปวช.1 สาขาวิชาเทคโนโลยีสารสนเทศ',
    curriculum: 'หลักสูตรประกาศนียบัตรวิชาชีพ พุทธศักราช 2567',
    credits: '2 หน่วยกิต (1-3-2)',
    totalHours: 72,
    theoryHours: 18,
    practiceHours: 54,
    totalUnits: 6,
    totalWeeks: 17,
    examWeek: 18,
    demoUnitsCount: 5,
    ownerName: 'คุณ ชนกันต์ แสงขัติย์',
    ownerNameEn: 'Chanakan',
    department: 'สาขาวิชาเทคโนโลยีสารสนเทศ',
    college: 'วิทยาลัยเทคโนโลยีโปลิเทคนิคลานนา เชียงใหม่',
    repoUrl: 'https://github.com/chanakansa2544-byte/-.git'
  };

  NetLab.UNITS = [
    {
      id: 1,
      code: 'หน่วยที่ 1',
      title: 'พื้นฐานการสื่อสารข้อมูลและประเภทเครือข่าย',
      theoryHours: 3,
      practiceHours: 9,
      weeks: [1, 2, 3],
      summary: 'องค์ประกอบ 5 ประการของการสื่อสารข้อมูล ทิศทางการส่งข้อมูล ขอบเขตเครือข่าย PAN/LAN/MAN/WAN มาตรฐานสากล และสถาปัตยกรรม P2P กับ Client-Server'
    },
    {
      id: 2,
      code: 'หน่วยที่ 2',
      title: 'สื่อกลาง อุปกรณ์เครือข่าย และเครือข่ายไร้สาย',
      theoryHours: 3,
      practiceHours: 9,
      weeks: [4, 5, 6],
      summary: 'แบบจำลอง OSI 7 Layers โทโพโลยีและสื่อกลางนำสัญญาณ การเข้าหัวสาย UTP T568A/B อุปกรณ์ Rack/Switch/Router และ Access Point ไร้สาย'
    },
    {
      id: 3,
      code: 'หน่วยที่ 3',
      title: 'แบบจำลองเครือข่ายและโพรโทคอล',
      theoryHours: 4,
      practiceHours: 12,
      weeks: [7, 8, 9, 10],
      summary: 'TCP/IP 4 Layers, Encapsulation/Ports, โครงสร้าง IPv4 32 บิตและเลขฐานสอง, Subnetting /24 ถึง /30, IPv6 128 บิต และการตรวจแก้เครือข่ายด้วย CLI'
    },
    {
      id: 4,
      code: 'หน่วยที่ 4',
      title: 'ระบบปฏิบัติการเครือข่ายและการบริหารจัดการระบบ',
      theoryHours: 3,
      practiceHours: 9,
      weeks: [11, 12, 13],
      summary: 'ระบบปฏิบัติการเครือข่าย (NOS) บน Virtual Machine, การจัดการผู้ใช้/กลุ่ม/สิทธิ์ไฟล์ NTFS และ Linux และการติดตั้งบริการ DHCP กับ DNS Server'
    },
    {
      id: 5,
      code: 'หน่วยที่ 5',
      title: 'การออกแบบระบบเครือข่ายและการจัดการความปลอดภัย',
      theoryHours: 2,
      practiceHours: 6,
      weeks: [14, 15],
      summary: 'การออกแบบเครือข่าย SOHO และจำลองระบบด้วย Cisco Packet Tracer, ภัยคุกคามทางไซเบอร์ (Phishing/Malware/DDoS), Firewall Filter Rules และความปลอดภัย Wi-Fi'
    },
    {
      id: 6,
      code: 'หน่วยที่ 6',
      title: 'การค้นหาข้อมูลและการประยุกต์ใช้',
      theoryHours: 2,
      practiceHours: 6,
      weeks: [16, 17],
      summary: 'การสืบค้นสารสนเทศทางเทคนิคขั้นสูงและ Cloud Services, แนวโน้ม IoT/5G/6G/Edge, พ.ร.บ. คอมพิวเตอร์ฯ และจรรยาบรรณวิชาชีพไอที'
    }
  ];

  NetLab.WEEKS = [
    {
      week: 1,
      unitId: 1,
      title: 'พื้นฐานการสื่อสารข้อมูลและองค์ประกอบของระบบเครือข่าย',
      objectives: '1.1.1-1.1.3 องค์ประกอบ 5 ประการ และทิศทางการสื่อสาร Simplex / Half-Duplex / Full-Duplex',
      assets: 'สไลด์ ส1 (10 หน้า), ใบเนื้อหา ส1, ใบงานที่ 1 และเฉลย',
      status: 'planned',
      demoUnitId: null,
      releaseTarget: 'v2.1',
      plannedActivity: 'Sim ทิศทางสื่อสาร Simplex / Half-Duplex / Full-Duplex Packet Flow'
    },
    {
      week: 2,
      unitId: 1,
      title: 'ประเภทและขอบเขตของเครือข่ายคอมพิวเตอร์',
      objectives: '1.2.1-1.2.3 ขอบเขต PAN / LAN / MAN / WAN, องค์กร IEEE/ISO/IETF และมาตรฐาน 802.3 / 802.11',
      assets: 'สไลด์ ส2 (12 หน้า), ใบเนื้อหา ส2, ใบงานที่ 2 และเฉลย',
      status: 'planned',
      demoUnitId: null,
      releaseTarget: 'v2.1',
      plannedActivity: 'Interactive Map จำแนกขอบเขต PAN ถึง WAN และจับคู่มาตรฐาน IEEE'
    },
    {
      week: 3,
      unitId: 1,
      title: 'สถาปัตยกรรมเครือข่ายและการประยุกต์ใช้งานระบบเครือข่าย',
      objectives: '1.3.1-1.3.3 เปรียบเทียบ Peer-to-Peer และ Client-Server ตามขนาดองค์กร',
      assets: 'สไลด์ ส3 (11 หน้า), ใบเนื้อหา ส3, ใบงานที่ 3 และเฉลย',
      status: 'planned',
      demoUnitId: null,
      releaseTarget: 'v2.1',
      plannedActivity: 'Scenario Builder เลือกสถาปัตยกรรม P2P หรือ Client-Server ให้เหมาะกับองค์กร'
    },
    {
      week: 4,
      unitId: 2,
      title: 'แบบจำลอง OSI 7 Layers และสื่อกลางนำสัญญาณเครือข่าย',
      objectives: '2.1.1-2.1.3 หน้าที่ OSI 7 ชั้น, โทโพโลยีเครือข่าย และสื่อกลางแบบมีสายกับไร้สาย',
      assets: 'สไลด์ ส4 (8 หน้า), ใบเนื้อหา ส4, ใบงานที่ 4 และเฉลย',
      status: 'demo',
      demoUnitId: 'w04',
      releaseTarget: 'v2.0-demo',
      plannedActivity: 'OSI 7-Layer Stack & PDU Builder + Media & Topology Advisor Lab (เปิดให้ใช้งานแล้ว)'
    },
    {
      week: 5,
      unitId: 2,
      title: 'การติดตั้งสายสัญญาณเคเบิลและอุปกรณ์ตู้แร็คมาตรฐาน',
      objectives: '2.2.1-2.2.3 ลำดับสี T568A/B, คีมย้ำ RJ-45, Cable Tester และโครงสร้างตู้แร็คหน่วย U',
      assets: 'สไลด์ ส5 (10 หน้า), ใบเนื้อหา ส5, ใบงานที่ 5 และเฉลย',
      status: 'planned',
      demoUnitId: null,
      releaseTarget: 'v2.1',
      plannedActivity: 'Interactive Cable Pinout Builder (T568A/T568B) & Virtual Cable Tester'
    },
    {
      week: 6,
      unitId: 2,
      title: 'อุปกรณ์เครือข่ายและการตั้งค่าระบบเครือข่ายไร้สาย',
      objectives: '2.3.1-2.3.3 NIC, Repeater, Hub, Switch, Router, Managed vs Unmanaged และ Access Point',
      assets: 'สไลด์ ส6 (14 หน้า), ใบเนื้อหา ส6, ใบงานที่ 6 และเฉลย',
      status: 'planned',
      demoUnitId: null,
      releaseTarget: 'v2.1',
      plannedActivity: 'Device Role Matcher & Access Point Wi-Fi Config Simulator'
    },
    {
      week: 7,
      unitId: 3,
      title: 'แบบจำลอง TCP/IP โพรโทคอลสื่อสาร พอร์ตบริการ และพื้นฐาน IPv4',
      objectives: '3.1.1-3.1.2, 3.2.1-3.2.2 TCP/IP 4 ชั้น, กระบวนการ Encapsulation/PDU และ Well-Known Ports',
      assets: 'สไลด์ ส7 (9 หน้า), ใบเนื้อหา ส7, ใบงานที่ 7 และเฉลย',
      status: 'planned',
      demoUnitId: null,
      releaseTarget: 'v2.2',
      plannedActivity: 'TCP/UDP Port Matching & Encapsulation Animator'
    },
    {
      week: 8,
      unitId: 3,
      title: 'โพรโทคอลเครือข่ายและการจัดสรรหมายเลข IP Address',
      objectives: '3.2.3-3.2.5 IPv4 32 บิต, เลขฐานสอง, Class A-E, Public/Private/NAT, APIPA และ Subnetting /24 ถึง /30',
      assets: 'สไลด์ ส8 (24 หน้า), ใบเนื้อหา ส8, ใบงานที่ 8 และเฉลย',
      status: 'demo',
      demoUnitId: 'w08',
      releaseTarget: 'v2.0-demo',
      plannedActivity: '8-Bit Binary Switchboard + IP Inspector & Live Subnet Splitter /24 ถึง /30 (อัปเกรดแล้ว)'
    },
    {
      week: 9,
      unitId: 3,
      title: 'การกำหนดค่า IP Address และการทดสอบเครือข่าย',
      objectives: '3.2.5-3.2.6 IPv6 กฎย่อรูป 2 ข้อ, Static vs DHCP, หน้าต่าง ncpa.cpl และคำสั่ง CLI 4 ขั้นตอน',
      assets: 'สไลด์ ส9 (14 หน้า), ใบเนื้อหา ส9, ใบงานที่ 9 และเฉลย',
      status: 'demo',
      demoUnitId: 'w09',
      releaseTarget: 'v2.0-demo',
      plannedActivity: 'IPv6 2-Rule Studio + Windows ncpa.cpl + CLI Terminal & Break-Fix (อัปเกรดแล้ว)'
    },
    {
      week: 10,
      unitId: 3,
      title: 'การวิเคราะห์ปัญหาเครือข่ายและบูรณาการ IP Address และ Subnetting',
      objectives: '3.2.7-3.2.8 Subnetting /25 ถึง /28 และวิเคราะห์ปัญหาตามชั้น OSI L1 ถึง L7 ด้วย CLI',
      assets: 'สไลด์ ส10 (16 หน้า), ใบเนื้อหา ส10, ใบงานที่ 10 และเฉลย',
      status: 'demo',
      demoUnitId: 'w09',
      releaseTarget: 'v2.0-demo (บูรณาการร่วมกับสัปดาห์ที่ 9) + v2.2 Deep Ticket',
      plannedActivity: 'เชื่อมใช้งานร่วมกับห้องปฏิบัติการ CLI & Break-Fix (สัปดาห์ 9-10) และเพิ่ม Ticket L1 ถึง L7 เฉพาะทางใน v2.2'
    },
    {
      week: 11,
      unitId: 4,
      title: 'ระบบปฏิบัติการเครือข่าย และ Virtual Machine',
      objectives: '4.1.1-4.1.3 NOS 4 เสาหลัก, Windows vs Linux Server, Hypervisor, Bridged/NAT/Host-Only',
      assets: 'สไลด์ ส11 (15 หน้า), ใบเนื้อหา ส11, ใบงานที่ 11 และเฉลย',
      status: 'planned',
      demoUnitId: null,
      releaseTarget: 'v2.2',
      plannedActivity: 'VM Resource & Network Mode (Bridged/NAT/Host-Only) Advisor'
    },
    {
      week: 12,
      unitId: 4,
      title: 'การจัดการผู้ใช้ สิทธิ์ไฟล์ และการแชร์ทรัพยากร',
      objectives: '4.2.1-4.2.3 หลักการ AGDLP/RBAC, NTFS Effective Permissions, Linux chmod และ SMB/Print Server',
      assets: 'สไลด์ ส12 (15 หน้า), ใบเนื้อหา ส12, ใบงานที่ 12 และเฉลย',
      status: 'planned',
      demoUnitId: null,
      releaseTarget: 'v2.2',
      plannedActivity: 'Effective Permission Calculator (NTFS + Share & chmod Octal Lab)'
    },
    {
      week: 13,
      unitId: 4,
      title: 'บริการเครือข่าย DHCP และ DNS Server',
      objectives: '4.3.1-4.3.2 DHCP Scope, กระบวนการ DORA, T1/T2 และ DNS Zones กับ Records (A/AAAA/CNAME/MX/PTR)',
      assets: 'สไลด์ ส13 (17 หน้า), ใบเนื้อหา ส13, ใบงานที่ 13 และเฉลย',
      status: 'demo',
      demoUnitId: 'w13',
      releaseTarget: 'v2.0-demo',
      plannedActivity: 'DHCP Scope & DORA Animator + Live nslookup & DNS Record Editor (อัปเกรดแล้ว)'
    },
    {
      week: 14,
      unitId: 5,
      title: 'การออกแบบเครือข่าย SOHO และการใช้ Cisco Packet Tracer',
      objectives: '5.1.1-5.1.3 การวิเคราะห์ 5 ปัจจัย, กฎ 100 เมตรและเผื่อ 30%, ผังกายภาพ/ตรรกะ และ Packet Tracer',
      assets: 'สไลด์ ส14 (16 หน้า), ใบเนื้อหา ส14, ใบงานที่ 14 และเฉลย',
      status: 'planned',
      demoUnitId: null,
      releaseTarget: 'v2.3',
      plannedActivity: 'SOHO Cable/Device Designer & Packet Tracer Link-LED Troubleshooter'
    },
    {
      week: 15,
      unitId: 5,
      title: 'ภัยคุกคามความปลอดภัย ระบบ Firewall และเครือข่ายไร้สาย',
      objectives: '5.2.1-5.2.3 CIA Triad, Malware/Phishing/MitM/DDoS, Top-Down ACL และ WPA2/WPA3 Hardening',
      assets: 'สไลด์ ส15 (17 หน้า), ใบเนื้อหา ส15, ใบงานที่ 15 และเฉลย',
      status: 'demo',
      demoUnitId: 'w15',
      releaseTarget: 'v2.0-demo',
      plannedActivity: 'Top-Down Firewall Filter Rules Simulator + Phishing URL Forensics 5 กรณี (อัปเกรดแล้ว)'
    },
    {
      week: 16,
      unitId: 6,
      title: 'การสืบค้นข้อมูลขั้นสูงและบริการบนระบบ Cloud',
      objectives: '6.1.1-6.1.2 Search Operators, เกณฑ์ CRAAP, IaaS/PaaS/SaaS และกฎสำรองข้อมูล 3-2-1',
      assets: 'สไลด์ ส16 (14 หน้า), ใบเนื้อหา ส16, ใบงานที่ 16 และเฉลย',
      status: 'planned',
      demoUnitId: null,
      releaseTarget: 'v2.3',
      plannedActivity: 'Search Operator Query Builder & Cloud Responsibility / 3-2-1 Checker'
    },
    {
      week: 17,
      unitId: 6,
      title: 'แนวโน้มเทคโนโลยีเครือข่าย พ.ร.บ. คอมพิวเตอร์ฯ และจรรยาบรรณไอที',
      objectives: '6.2.1-6.2.2 IoT/Edge, 5G/6G, Wi-Fi 7, SDN/AI-Ops, พ.ร.บ. คอมพิวเตอร์ฯ ม.5-26 และจรรยาบรรณ 4 หลัก',
      assets: 'สไลด์ ส17 (18 หน้า), ใบเนื้อหา ส17, ใบงานที่ 17 และเฉลย',
      status: 'planned',
      demoUnitId: null,
      releaseTarget: 'v2.3',
      plannedActivity: 'พ.ร.บ. คอมพิวเตอร์ฯ Case Verdict Quiz & Capstone Unit 1 ถึง 6 Concept Linker'
    }
  ];

  NetLab.DEMO_HIGHLIGHTS = [
    {
      id: 'w04',
      shortWeek: 'ส.4',
      shortTitle: 'OSI & สื่อกลาง',
      weekLabel: 'สัปดาห์ที่ 4',
      unitLabel: 'หน่วยที่ 2',
      badge: 'ใหม่ในเดโม',
      activityTag: 'จัดเรียง OSI 7 ชั้น + เลือกสาย/โทโพโลยี',
      icon: 'layers',
      title: 'แบบจำลอง OSI 7 Layers และสื่อกลางนำสัญญาณ',
      desc: 'ฝึกเรียงชั้น OSI จับคู่ PDU/อุปกรณ์ และเลือกสาย UTP/Fiber กับโทโพโลยีจากโจทย์หน้างาน'
    },
    {
      id: 'w08',
      shortWeek: 'ส.8',
      shortTitle: 'ฐานสอง & Subnet',
      weekLabel: 'สัปดาห์ที่ 8',
      unitLabel: 'หน่วยที่ 3',
      badge: 'พร้อมใช้งาน',
      activityTag: 'สวิตช์บิต 8 บิต + แบ่งวง /24–/30',
      icon: 'cpu',
      title: 'เลขฐานสอง 8 บิต และ Subnetting (/24 ถึง /30)',
      desc: 'กดเปิด-ปิดสวิตช์บิต 128–1 ดูค่าเรียลไทม์ ตรวจคลาส IP และหั่นวงย่อยด้วยไม้บรรทัด 0–255'
    },
    {
      id: 'w09',
      shortWeek: 'ส.9–10',
      shortTitle: 'IPv6 & CLI',
      weekLabel: 'สัปดาห์ที่ 9–10',
      unitLabel: 'หน่วยที่ 3',
      badge: 'พร้อมใช้งาน',
      activityTag: 'ย่อ IPv6 + ซ่อมเน็ต PC-LAB-04 + CLI',
      icon: 'terminal',
      title: 'IPv6 2-Rule, ncpa.cpl และ CLI Diagnostics',
      desc: 'ฝึกย่อรูป IPv6 ตั้งค่า IPv4 แบบ Windows และใช้คำสั่ง ipconfig/ping แก้ภารกิจเน็ตหลุด'
    },
    {
      id: 'w13',
      shortWeek: 'ส.13',
      shortTitle: 'DHCP & DNS',
      weekLabel: 'สัปดาห์ที่ 13',
      unitLabel: 'หน่วยที่ 4',
      badge: 'พร้อมใช้งาน',
      activityTag: 'จำลอง DORA 4 ขั้น + nslookup สด',
      icon: 'server',
      title: 'บริการ DHCP (DORA) และ DNS Server',
      desc: 'ดูการแจก IP แบบ D-O-R-A ทีละขั้น จัดการตาราง Lease และลองรัน nslookup แก้ระเบียน DNS'
    },
    {
      id: 'w15',
      shortWeek: 'ส.15',
      shortTitle: 'Firewall & Phishing',
      weekLabel: 'สัปดาห์ที่ 15',
      unitLabel: 'หน่วยที่ 5',
      badge: 'พร้อมใช้งาน',
      activityTag: 'ตั้งกฎ Firewall + จับผิดเว็บปลอม 5 เคส',
      icon: 'shield',
      title: 'Firewall Filter Rules และตรวจจับ Phishing',
      desc: 'ทดลองเรียงกฎ Firewall แบบ Top-Down ยิงแพ็กเก็ตทดสอบ และวิเคราะห์ลิงก์หลอกลวง 5 กรณี'
    }
  ];

  NetLab.FUTURE_FEATURES = [
    {
      id: 'sso',
      icon: 'lock',
      title: 'ระบบลงชื่อเข้าใช้งานผู้เรียนและผู้สอน (Login / SSO)',
      phase: 'แผนพัฒนาเฟส 2',
      desc: 'รองรับการเข้าสู่ระบบด้วยรหัสนักศึกษา ปวช.1 หรือบัญชีวิทยาลัย เพื่อแยกสิทธิ์ผู้เรียนกับผู้สอนโดยไม่กระทบการใช้งานแบบเปิดในเวอร์ชันตัวอย่าง'
    },
    {
      id: 'profile',
      icon: 'users',
      title: 'ข้อมูลโปรไฟล์ผู้เรียนและความก้าวหน้ารายหน่วย',
      phase: 'แผนพัฒนาเฟส 2',
      desc: 'บันทึกประวัติการเปิดอ่านสไลด์ การทำใบงาน และสถานะการผ่านกิจกรรมทดลองครบทั้ง 17 สัปดาห์ของแต่ละคน'
    },
    {
      id: 'scores',
      icon: 'award',
      title: 'ระบบเก็บคะแนน Pre-test / Post-test และใบงานอัตโนมัติ',
      phase: 'แผนพัฒนาเฟส 2',
      desc: 'จัดเก็บคะแนนแบบประเมินรายสัปดาห์ลงฐานข้อมูล เพื่อคำนวณพัฒนาการก่อนเรียนและหลังเรียนสำหรับงานวิจัยในชั้นเรียน (CAR)'
    },
    {
      id: 'analytics',
      icon: 'sliders',
      title: 'แดชบอร์ดวิเคราะห์ผลสัมฤทธิ์ผู้สอน (CAR Analytics)',
      phase: 'แผนพัฒนาเฟส 2',
      desc: 'แสดงกราฟค่าเฉลี่ยรายจุดประสงค์ หัวข้อที่ผู้เรียนตอบผิดบ่อย และส่งออกตารางคะแนนเป็นไฟล์ CSV/Excel'
    },
    {
      id: 'leaderboard',
      icon: 'network',
      title: 'ระบบภารกิจห้องเรียนและกระดานความคืบหน้า (Leaderboard)',
      phase: 'แผนพัฒนาเฟส 3',
      desc: 'เชื่อมต่อกับเครื่องมือสุ่มเลขที่และจับเวลาในห้องเรียน เพื่อสร้างแรงจูงใจในการทำภารกิจ Break-Fix เป็นทีม'
    }
  ];
})(window);
