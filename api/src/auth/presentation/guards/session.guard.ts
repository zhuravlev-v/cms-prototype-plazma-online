import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException
} from '@nestjs/common';
import { AuthService } from '../../application/auth.service.js';
import type { AuthenticatedRequest } from '../http.types.js';

@Injectable()
export class SessionGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = request.cookies?.session;
    const user = token
      ? await this.authService.getUserBySession(token)
      : undefined;

    if (!user) {
      throw new UnauthorizedException();
    }

    request.user = user;
    return true;
  }
}
