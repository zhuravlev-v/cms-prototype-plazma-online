import { Injectable } from '@nestjs/common';
import { createHash } from 'node:crypto';
import { PrismaService } from '../../../database/prisma.service.js';
import type { Session } from '../../domain/auth.types.js';

function tokenHash(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

@Injectable()
export class SessionsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(token: string, session: Session): Promise<void> {
    await this.prisma.session.create({
      data: {
        tokenHash: tokenHash(token),
        userId: session.userId,
        expiresAt: new Date(session.expiresAt)
      }
    });
  }

  async findByToken(token: string): Promise<Session | undefined> {
    const session = await this.prisma.session.findFirst({
      where: {
        tokenHash: tokenHash(token),
        expiresAt: { gt: new Date() }
      }
    });
    return session
      ? { userId: session.userId, expiresAt: session.expiresAt.getTime() }
      : undefined;
  }

  async delete(token: string): Promise<void> {
    await this.prisma.session.deleteMany({
      where: { tokenHash: tokenHash(token) }
    });
  }
}
