import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { PrismaService } from '../prisma/prisma.service';

type ProjectBody = { code: string; name: string; description?: string; startDate: string; dueDate: string; status?: string; priority?: string; progress?: number; ownerId?: string };
const data = (body: ProjectBody) => ({ code: body.code, name: body.name, description: body.description, startDate: new Date(`${body.startDate.slice(0, 10)}T00:00:00Z`), dueDate: new Date(`${body.dueDate.slice(0, 10)}T00:00:00Z`), status: body.status, priority: body.priority, progress: Number(body.progress ?? 0) });

@Controller('projects') @UseGuards(JwtAuthGuard, RolesGuard)
export class ProjectsController {
  constructor(private readonly prisma: PrismaService) {}
  @Get() findAll() { return this.prisma.project.findMany({ include: { owner: { select: { id: true, name: true } }, _count: { select: { worklogs: true } } }, orderBy: { startDate: 'desc' } }); }
  @Post() @Roles(Role.ADMIN, Role.IT_MANAGER)
  create(@Body() body: ProjectBody, @CurrentUser() user: AuthUser) { return this.prisma.project.create({ data: { ...data(body), ownerId: body.ownerId || user.id } }); }
  @Patch(':id') @Roles(Role.ADMIN, Role.IT_MANAGER)
  update(@Param('id') id: string, @Body() body: ProjectBody) { return this.prisma.project.update({ where: { id }, data: data(body) }); }
  @Delete(':id') @Roles(Role.ADMIN, Role.IT_MANAGER)
  remove(@Param('id') id: string) { return this.prisma.project.delete({ where: { id } }); }
}
