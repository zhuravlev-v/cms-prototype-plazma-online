import { Module } from '@nestjs/common';
import { AuthService } from './application/auth.service.js';
import { AuthController } from './presentation/auth.controller.js';
import { SessionGuard } from './presentation/guards/session.guard.js';
import { SessionsRepository } from './infrastructure/repositories/sessions.repository.js';
import { UsersRepository } from './infrastructure/repositories/users.repository.js';

@Module({
  controllers: [AuthController],
  providers: [AuthService, SessionGuard, SessionsRepository, UsersRepository],
  exports: [AuthService, SessionGuard],
})
export class AuthModule {}
