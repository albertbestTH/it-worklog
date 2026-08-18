import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Request } from 'express';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthUser } from './auth.types';
import { jwtSecret } from './jwt.config';

const cookieExtractor = (request: Request) => request?.cookies?.it_worklog_token ?? null;

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() { super({ jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]), ignoreExpiration: false, secretOrKey: jwtSecret() }); }
  validate(payload: { sub: string; email: string; name: string; role: AuthUser['role'] }): AuthUser {
    return { id: payload.sub, email: payload.email, name: payload.name, role: payload.role };
  }
}
