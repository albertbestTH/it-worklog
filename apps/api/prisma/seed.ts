import { PrismaClient, Role } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const seedPassword = process.env.SEED_ADMIN_PASSWORD;
  if (!seedPassword || seedPassword.length < 12) throw new Error('SEED_ADMIN_PASSWORD of at least 12 characters is required');
  const passwordHash = await hash(seedPassword, 12);
  const admin = await prisma.user.upsert({ where: { email: 'admin@itworklog.local' }, update: { passwordHash }, create: { name: 'System Admin', email: 'admin@itworklog.local', passwordHash, role: Role.ADMIN, department: 'IT', site: 'THCHA1' } });
  await prisma.user.upsert({ where: { email: 'staff@itworklog.local' }, update: { passwordHash }, create: { name: 'IT Staff', email: 'staff@itworklog.local', passwordHash, role: Role.IT_STAFF, department: 'IT', site: 'THPRA' } });
  const masters: Record<string, string[]> = { SITE: ['THCHA1', 'THPRA'], DEPARTMENT: ['IT', 'Production', 'Warehouse', 'HR'], WORKLOG_CATEGORY: ['User Support', 'Hardware', 'Software', 'Network', 'Server', 'Security', 'CCTV', 'Printer', 'Project', 'Maintenance', 'Other'], STOCK_CATEGORY: ['Peripheral', 'Adapter', 'Network', 'Spare Parts'] };
  for (const [type, values] of Object.entries(masters)) for (const value of values) await prisma.masterData.upsert({ where: { type_value: { type, value } }, update: {}, create: { type, value } });
  const project = await prisma.project.upsert({ where: { code: 'PRJ-2026-001' }, update: {}, create: { code: 'PRJ-2026-001', name: 'Network Stability Improvement', description: 'Improve network reliability', ownerId: admin.id, startDate: new Date('2026-08-01'), dueDate: new Date('2026-09-30'), status: 'In Progress', priority: 'High', progress: 72 } });
  const existingWorklog = await prisma.worklog.findFirst({ where: { title: 'Check warehouse network switch', workDate: new Date('2026-08-18') } });
  if (!existingWorklog) await prisma.worklog.create({ data: { workDate: new Date('2026-08-18'), title: 'Check warehouse network switch', description: 'Verify ports and VLAN', category: 'Network', status: 'Completed', priority: 'Normal', department: 'Warehouse', site: 'THPRA', assigneeId: admin.id, projectId: project.id, resolution: 'Corrected VLAN and verified connectivity' } });
  await prisma.stockItem.upsert({ where: { itemCode: 'IT-KB-001' }, update: {}, create: { itemCode: 'IT-KB-001', name: 'Keyboard USB', category: 'Peripheral', brand: 'Logitech', model: 'K120', unit: 'piece', quantity: 2, reorderPoint: 5, location: 'IT Store' } });
}

main().finally(async () => prisma.$disconnect());
