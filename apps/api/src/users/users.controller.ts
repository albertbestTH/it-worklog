import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { hash } from 'bcryptjs';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { PrismaService } from '../prisma/prisma.service';

const safeUser = { id: true, name: true, email: true, role: true, department: true, site: true, active: true, createdAt: true } as const;

@Controller('users') @UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly prisma: PrismaService) {}
  @Get() @Roles(Role.ADMIN, Role.IT_MANAGER)
  findAll() { return this.prisma.user.findMany({ select: safeUser, orderBy: { name: 'asc' } }); }
  @Post() @Roles(Role.ADMIN)
  async create(@Body() body: { name: string; email: string; password: string; role: Role; department?: string; site?: string }) {
    const passwordHash = await hash(body.password, 12);
    return this.prisma.user.create({ data: { name: body.name, email: body.email, passwordHash, role: body.role, department: body.department, site: body.site }, select: safeUser });
  }
  @Patch(':id') @Roles(Role.ADMIN)
  update(@Param('id') id: string, @Body() body: { name?: string; role?: Role; department?: string; site?: string; active?: boolean }) { return this.prisma.user.update({ where: { id }, data: body, select: safeUser }); }
}
