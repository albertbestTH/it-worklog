import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare } from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService, private readonly jwt: JwtService) {}
  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user?.active || !(await compare(password, user.passwordHash))) throw new UnauthorizedException('Invalid credentials');
    const safeUser = { id: user.id, email: user.email, name: user.name, role: user.role };
    return { user: safeUser, token: await this.jwt.signAsync({ sub: user.id, email: user.email, name: user.name, role: user.role }) };
  }
}
