import { Injectable } from '@nestjs/common';
import type { StoredUser } from '../../domain/auth.types.js';

@Injectable()
export class UsersRepository {
  private readonly users = new Map<number, StoredUser>();
  private nextUserId = 2;

  constructor() {
    this.users.set(1, {
      id: 1,
      name: 'user',
      email: 'user@user.com',
      inn: '0000000000',
      kpp: '000000000',
      passwordHash:
        '094c93f877d81052cff60225842122d623064939719f3aa86b99400513bf52a67a9d6421c0e1a92b04763a7382880706a32046e9fcf05fbc595dd3c3ea9830e9',
      passwordSalt: 'cms-prototype-seed-salt'
    });
  }

  findByEmail(email: string): StoredUser | undefined {
    return [...this.users.values()].find((user) => user.email === email);
  }

  findById(id: number): StoredUser | undefined {
    return this.users.get(id);
  }

  create(user: Omit<StoredUser, 'id'>): StoredUser {
    const createdUser = { ...user, id: this.nextUserId++ };
    this.users.set(createdUser.id, createdUser);
    return createdUser;
  }
}
