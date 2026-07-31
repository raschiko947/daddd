import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey:
        configService.get<string>('JWT_SECRET') ||
        'YOUR_SECRET_KEY_HERE_CHANGE_ME',
    });
  }

  async validate(payload: any) {
    return {
      id: Number(payload.sub), // cast to number to prevent NaN in DB queries
      email: payload.email,
      name: payload.name,
    };
  }
}