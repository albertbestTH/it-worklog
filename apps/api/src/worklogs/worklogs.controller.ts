import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { PrismaService } from '../prisma/prisma.service';

type WorklogBody = { workDate: string; title: string; description: string; category: string; status?: string; priority?: string; department?: string; site?: string; startedAt?: string; completedAt?: string; resolution?: string; projectId?: string; assigneeId?: string };
const time = (date: string, value?: string) => value ? new Date(`${date}T${value.length === 5 ? `${value}:00` : value}`) : null;
const data = (body: WorklogBody) => ({ workDate: new Date(`${body.workDate.slice(0, 10)}T00:00:00Z`), title: body.title, description: body.description, category: body.category, status: body.status, priority: body.priority, department: body.department, site: body.site, startedAt: time(body.workDate.slice(0, 10), body.startedAt), completedAt: time(body.workDate.slice(0, 10), body.completedAt), resolution: body.resolution || null, projectId: body.projectId || null });

@Controller('worklogs') @UseGuards(JwtAuthGuard, RolesGuard)
export class WorklogsController {
  constructor(private readonly prisma: PrismaService) {}
  @Get() findAll() { return this.prisma.worklog.findMany({ include: { assignee: { select: { id: true, name: true } }, project: { select: { id: true, name: true } } }, orderBy: [{ workDate: 'desc' }, { createdAt: 'desc' }] }); }
  @Post() @Roles(Role.ADMIN, Role.IT_MANAGER, Role.IT_STAFF)
  create(@Body() body: WorklogBody, @CurrentUser() user: AuthUser) { return this.prisma.worklog.create({ data: { ...data(body), assigneeId: body.assigneeId || user.id } }); }
  @Patch(':id') @Roles(Role.ADMIN, Role.IT_MANAGER, Role.IT_STAFF)
  update(@Param('id') id: string, @Body() body: WorklogBody) { return this.prisma.worklog.update({ where: { id }, data: data(body) }); }
  @Delete(':id') @Roles(Role.ADMIN, Role.IT_MANAGER, Role.IT_STAFF)
  remove(@Param('id') id: string) { return this.prisma.worklog.delete({ where: { id } }); }
}
