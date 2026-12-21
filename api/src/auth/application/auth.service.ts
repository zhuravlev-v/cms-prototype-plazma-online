import {
  ConflictException,
  Injectable,
  Logger,
  UnauthorizedException
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { SessionsRepository } from '../infrastructure/repositories/sessions.repository.js';
import { UsersRepository } from '../infrastructure/repositories/users.repository.js';
import { RegisterDto } from '../presentation/dto/auth.dto.js';
import type { StoredUser, User } from '../domain/auth.types.js';

const scryptAsync = promisify(scrypt);

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly sessionsRepository: SessionsRepository,
    private readonly configService: ConfigService
  ) {}

  async register(dto: RegisterDto): Promise<string> {
    const email = this.normalizeEmail(dto.email);
    if (this.usersRepository.findByEmail(email)) {
      throw new ConflictException('Email is already registered');
    }

    const { hash, salt } = await this.hashPassword(dto.password);
    const user = this.usersRepository.create({
      name: dto.name,
      email,
      inn: dto.inn,
      kpp: dto.kpp,
      ...(dto.address ? { address: dto.address } : {}),
      passwordHash: hash,
      passwordSalt: salt
    });
    this.logger.log(
      JSON.stringify({ event: 'auth.register.success', userId: user.id })
    );
    return this.createSession(user.id);
  }

  async login(emailInput: string, password: string): Promise<string> {
    const user = this.usersRepository.findByEmail(
      this.normalizeEmail(emailInput)
    );
    if (
      !user ||
      !(await this.verifyPassword(
        password,
        user.passwordHash,
        user.passwordSalt
      ))
    ) {
      this.logger.warn(JSON.stringify({ event: 'auth.login.failure' }));
      throw new UnauthorizedException('Invalid email or password');
    }

    this.logger.log(
      JSON.stringify({ event: 'auth.login.success', userId: user.id })
    );
    return this.createSession(user.id);
  }

  logout(token?: string): void {
    if (token) {
      this.sessionsRepository.delete(token);
    }
  }

  getUserBySession(token: string): User | undefined {
    const session = this.sessionsRepository.findByToken(token);
    if (!session) {
      return undefined;
    }

    if (session.expiresAt <= Date.now()) {
      this.sessionsRepository.delete(token);
      return undefined;
    }

    const user = this.usersRepository.findById(session.userId);
    return user ? this.toPublicUser(user) : undefined;
  }

  private createSession(userId: number): string {
    const token = randomBytes(32).toString('hex');
    this.sessionsRepository.save(token, {
      userId,
      expiresAt:
        Date.now() + this.configService.getOrThrow<number>('SESSION_TTL_MS')
    });
    return token;
  }

  private async hashPassword(
    password: string
  ): Promise<{ hash: string; salt: string }> {
    const salt = randomBytes(16).toString('hex');
    const derivedKey = (await scryptAsync(password, salt, 64)) as Buffer;
    return { hash: derivedKey.toString('hex'), salt };
  }

  private async verifyPassword(
    password: string,
    hash: string,
    salt: string
  ): Promise<boolean> {
    const derivedKey = (await scryptAsync(password, salt, 64)) as Buffer;
    const storedKey = Buffer.from(hash, 'hex');
    return (
      storedKey.length === derivedKey.length &&
      timingSafeEqual(storedKey, derivedKey)
    );
  }

  private toPublicUser(user: StoredUser): User {
    const {
      passwordHash: _passwordHash,
      passwordSalt: _passwordSalt,
      ...publicUser
    } = user;
    return publicUser;
  }

  private normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
  }
}
