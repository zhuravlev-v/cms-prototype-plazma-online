import { ConflictException, Injectable } from '@nestjs/common';
import { Prisma, type User } from '../../../generated/prisma/client.js';
import { PrismaService } from '../../../database/prisma.service.js';
import type { StoredUser } from '../../domain/auth.types.js';

function toStoredUser(user: User): StoredUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    inn: user.inn,
    kpp: user.kpp,
    ...(user.address ? { address: user.address } : {}),
    passwordHash: user.passwordHash,
    passwordSalt: user.passwordSalt
  };
}

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<StoredUser | undefined> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    return user ? toStoredUser(user) : undefined;
  }

  async findById(id: number): Promise<StoredUser | undefined> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    return user ? toStoredUser(user) : undefined;
  }

  async create(user: Omit<StoredUser, 'id'>): Promise<StoredUser> {
    try {
      return toStoredUser(await this.prisma.user.create({ data: user }));
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Email is already registered');
      }
      throw error;
    }
  }
}
