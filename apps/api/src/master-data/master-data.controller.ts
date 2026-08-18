import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { PrismaService } from '../prisma/prisma.service';

@Controller('master-data') @UseGuards(JwtAuthGuard, RolesGuard)
export class MasterDataController {
  constructor(private readonly prisma: PrismaService) {}
  @Get() findAll() { return this.prisma.masterData.findMany({ orderBy: [{ type: 'asc' }, { value: 'asc' }] }); }
  @Post() @Roles(Role.ADMIN, Role.IT_MANAGER)
  create(@Body() body: { type: string; value: string; active?: boolean }) { return this.prisma.masterData.create({ data: body }); }
  @Patch(':id') @Roles(Role.ADMIN, Role.IT_MANAGER)
  update(@Param('id') id: string, @Body() body: { value?: string; active?: boolean }) { return this.prisma.masterData.update({ where: { id }, data: body }); }
  @Delete(':id') @Roles(Role.ADMIN)
  remove(@Param('id') id: string) { return this.prisma.masterData.delete({ where: { id } }); }
}
