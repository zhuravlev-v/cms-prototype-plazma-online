import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards
} from '@nestjs/common';
import {
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags
} from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { plainToInstance } from 'class-transformer';
import type { Request, Response } from 'express';
import { AuthService } from '../application/auth.service.js';
import { LoginDto, RegisterDto, UserResponseDto } from './dto/auth.dto.js';
import type { AuthenticatedRequest } from './http.types.js';
import { SessionGuard } from './guards/session.guard.js';

const SESSION_COOKIE = 'session';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService
  ) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a user and start a session' })
  @ApiResponse({ status: 201, description: 'Session created' })
  async register(
    @Body() dto: RegisterDto,
    @Res({ passthrough: true }) response: Response
  ): Promise<void> {
    this.setSessionCookie(response, await this.authService.register(dto));
  }

  @Post('login')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Log in and start a session' })
  @ApiNoContentResponse({ description: 'Session created' })
  async login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) response: Response
  ): Promise<void> {
    this.setSessionCookie(
      response,
      await this.authService.login(dto.email, dto.password)
    );
  }

  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'End the current session' })
  @ApiNoContentResponse({ description: 'Session ended' })
  async logout(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response
  ): Promise<void> {
    await this.authService.logout(request.cookies?.[SESSION_COOKIE]);
    response.clearCookie(SESSION_COOKIE, this.cookieOptions());
  }

  @Get('me')
  @UseGuards(SessionGuard)
  @ApiOperation({ summary: 'Get the current user' })
  @ApiOkResponse({ type: UserResponseDto })
  me(@Req() request: AuthenticatedRequest): UserResponseDto {
    return plainToInstance(UserResponseDto, request.user, {
      excludeExtraneousValues: true
    });
  }

  private setSessionCookie(response: Response, token: string): void {
    response.cookie(SESSION_COOKIE, token, this.cookieOptions());
  }

  private cookieOptions() {
    const isProduction =
      this.configService.getOrThrow<string>('NODE_ENV') === 'production';

    return {
      httpOnly: true,
      sameSite: isProduction ? ('none' as const) : ('lax' as const),
      secure: isProduction,
      path: '/',
      maxAge: this.configService.getOrThrow<number>('SESSION_TTL_MS')
    };
  }
}
