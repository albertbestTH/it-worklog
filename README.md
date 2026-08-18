# IT Worklog

ระบบบันทึกงานประจำวันของฝ่าย IT พร้อม Project Tracking, IT Stock และ Reports

## MVP

- Dashboard สรุปงาน โปรเจกต์ และ Stock ต่ำ
- Worklog CRUD พร้อม validation
- Project CRUD และติดตามความคืบหน้า
- Stock Item และ Stock Movement
- ป้องกันการเบิกเกินจำนวนคงเหลือ
- Reports และ Export CSV
- User และ Master Data views
- บันทึกข้อมูลใน Local Storage
- Responsive UI

## เริ่มต้นใช้งาน

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

เวอร์ชันนี้เป็น Frontend MVP ที่ใช้ Local Storage เพื่อทดลอง workflow ได้ทันที การเชื่อม Backend API, PostgreSQL และ Server Authentication เป็น Production Foundation ถัดไปตาม Technical Design
