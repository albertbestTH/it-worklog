# IT Worklog

Production foundation สำหรับระบบงาน IT ภายในขอบเขตที่กำหนด: Daily IT Worklog, Project Management, IT Stock / Inventory, Reports และ Users/Roles/Master Data

## Architecture

- Frontend: React + Vite ที่ root
- Backend: NestJS ใน `apps/api`
- Database: PostgreSQL 16
- ORM: Prisma
- Authentication: JWT ใน HttpOnly cookie
- Roles: `ADMIN`, `IT_MANAGER`, `IT_STAFF`, `VIEWER`

## Setup

ต้องมี Node.js, npm และ Docker Desktop จากนั้น:

```bash
npm install
copy .env.example .env
docker compose up -d postgres
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:seed
```

แก้ `JWT_SECRET` และ `SEED_ADMIN_PASSWORD` ใน `.env` ก่อน migrate/seed ห้าม commit ไฟล์ `.env`

## Run

เปิดสอง terminal:

```bash
npm run dev:api
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend health: `http://localhost:3000/api/health`
- Seed admin: `admin@itworklog.local` และรหัสผ่านจาก `SEED_ADMIN_PASSWORD`

## Verification

```bash
npm test
npm run test:api
npm run build
npm run build:api
npm audit --omit=dev
```

## API modules

- `/api/auth`
- `/api/users`
- `/api/worklogs`
- `/api/projects`
- `/api/stock`
- `/api/reports`
- `/api/master-data`

ข้อมูล generated และข้อมูลลับ เช่น `node_modules`, `dist`, `.env` และ database volume ไม่ถูกเก็บใน Git
