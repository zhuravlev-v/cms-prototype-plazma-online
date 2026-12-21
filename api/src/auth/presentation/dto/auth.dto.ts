import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import {
  IsEmail,
  IsOptional,
  IsString,
  Length,
  Matches
} from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'ООО Ромашка' })
  @IsString()
  @Length(1, 200)
  name!: string;

  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  @Length(3, 320)
  email!: string;

  @ApiProperty({ example: '1234567890' })
  @IsString()
  @Matches(/^\d{10,12}$/)
  inn!: string;

  @ApiProperty({ example: '123456789' })
  @IsString()
  @Matches(/^\d{9}$/)
  kpp!: string;

  @ApiPropertyOptional({ example: 'г. Алматы, ул. Абая, 10' })
  @IsOptional()
  @IsString()
  @Length(1, 500)
  address?: string;

  @ApiProperty({ example: 'secure-password', minLength: 6 })
  @IsString()
  @Length(6, 128)
  password!: string;
}

export class LoginDto {
  @ApiProperty({ example: 'user@user.com' })
  @IsEmail()
  @Length(3, 320)
  email!: string;

  @ApiProperty({ example: 'user123', minLength: 6 })
  @IsString()
  @Length(6, 128)
  password!: string;
}

export class UserResponseDto {
  @Expose()
  @ApiProperty({ example: 1 })
  id!: number;

  @Expose()
  @ApiProperty({ example: 'user' })
  name!: string;

  @Expose()
  @ApiProperty({ example: 'user@user.com' })
  email!: string;

  @Expose()
  @ApiProperty({ example: '0000000000' })
  inn!: string;

  @Expose()
  @ApiProperty({ example: '000000000' })
  kpp!: string;

  @Expose()
  @ApiPropertyOptional({ example: 'г. Краснодар, ул. Красная, 10' })
  address?: string;
}
