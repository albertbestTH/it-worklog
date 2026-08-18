import { BadRequestException, Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { AuthUser } from '../auth/auth.types';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { PrismaService } from '../prisma/prisma.service';

const increases = new Set(['Receive', 'Return', 'Adjustment Increase']);

@Controller('stock') @UseGuards(JwtAuthGuard, RolesGuard)
export class StockController {
  constructor(private readonly prisma: PrismaService) {}
  @Get('items') items() { return this.prisma.stockItem.findMany({ orderBy: { name: 'asc' } }); }
  @Get('movements') movements() { return this.prisma.stockMovement.findMany({ include: { stockItem: { select: { itemCode: true, name: true } }, performedBy: { select: { name: true } } }, orderBy: { createdAt: 'desc' }, take: 200 }); }
  @Post('items') @Roles(Role.ADMIN, Role.IT_MANAGER)
  createItem(@Body() body: { itemCode: string; name: string; category: string; brand?: string; model?: string; unit: string; quantity?: number; reorderPoint?: number; location: string }) {
    return this.prisma.stockItem.create({ data: { itemCode: body.itemCode, name: body.name, category: body.category, brand: body.brand, model: body.model, unit: body.unit, quantity: Number(body.quantity ?? 0), reorderPoint: Number(body.reorderPoint ?? 0), location: body.location } });
  }
  @Post('items/:id/movements') @Roles(Role.ADMIN, Role.IT_MANAGER, Role.IT_STAFF)
  async move(@Param('id') id: string, @Body() body: { type: string; quantity: number; recipientName?: string; reason?: string }, @CurrentUser() user: AuthUser) {
    const quantity = Number(body.quantity);
    if (!Number.isInteger(quantity) || quantity <= 0) throw new BadRequestException('Quantity must be a positive integer');
    return this.prisma.$transaction(async tx => {
      const item = await tx.stockItem.findUniqueOrThrow({ where: { id } });
      const balanceAfter = item.quantity + (increases.has(body.type) ? quantity : -quantity);
      if (balanceAfter < 0) throw new BadRequestException('Insufficient stock');
      await tx.stockItem.update({ where: { id }, data: { quantity: balanceAfter } });
      const movement = await tx.stockMovement.create({ data: { stockItemId: id, type: body.type, quantity, balanceAfter, recipientName: body.recipientName, reason: body.reason, performedById: user.id } });
      return { ...movement, performedBy: user.name };
    });
  }
}
