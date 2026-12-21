import { Injectable } from '@nestjs/common';
import type { Session } from '../../domain/auth.types.js';

@Injectable()
export class SessionsRepository {
  private readonly sessions = new Map<string, Session>();

  save(token: string, session: Session): void {
    this.sessions.set(token, session);
  }

  findByToken(token: string): Session | undefined {
    return this.sessions.get(token);
  }

  delete(token: string): void {
    this.sessions.delete(token);
  }
}
