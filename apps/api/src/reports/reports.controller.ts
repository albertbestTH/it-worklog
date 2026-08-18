import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';

const date = (value: Date) => value.toISOString().slice(0, 10);
const clock = (value: Date | null) => value ? value.toISOString().slice(11, 16) : '';

@Controller('reports') @UseGuards(JwtAuthGuard)
export class ReportsController {
  constructor(private readonly prisma: PrismaService) {}
  @Get('overview')
  async overview() {
    const [rawWorklogs, rawProjects, rawStock, rawMovements, users, masterData] = await Promise.all([
      this.prisma.worklog.findMany({ include: { assignee: { select: { name: true } } }, orderBy: { workDate: 'desc' } }),
      this.prisma.project.findMany({ include: { owner: { select: { name: true } } }, orderBy: { startDate: 'desc' } }),
      this.prisma.stockItem.findMany({ orderBy: { name: 'asc' } }),
      this.prisma.stockMovement.findMany({ include: { performedBy: { select: { name: true } } }, orderBy: { createdAt: 'desc' }, take: 200 }),
      this.prisma.user.findMany({ select: { id: true, name: true, email: true, role: true, department: true, site: true, active: true } }),
      this.prisma.masterData.findMany({ orderBy: [{ type: 'asc' }, { value: 'asc' }] })
    ]);
    const worklogs = rawWorklogs.map(({ assignee, ...item }) => ({ ...item, workDate: date(item.workDate), startedAt: clock(item.startedAt), completedAt: clock(item.completedAt), assignee: assignee?.name ?? '' }));
    const projects = rawProjects.map(({ owner, ...item }) => ({ ...item, startDate: date(item.startDate), dueDate: date(item.dueDate), owner: owner?.name ?? '' }));
    const stock = rawStock.map(item => ({ ...item, status: item.quantity === 0 ? 'Out of Stock' : item.quantity <= item.reorderPoint ? 'Low Stock' : 'Available' }));
    const movements = rawMovements.map(({ performedBy, ...item }) => ({ ...item, performedBy: performedBy?.name ?? '' }));
    return { worklogs, projects, stock, movements, users, masterData };
  }
}
