import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { BadRequestException } from '../../common/exceptions/bad-request.exception';
import { UnauthorizedException } from '../../common/exceptions/unauthorized.exception';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const exists = await this.usersService.findByEmail(dto.email);
    if (exists) {
      throw BadRequestException.RESOURCE_ALREADY_EXISTS('Email already in use.');
    }

    const hashed = await bcrypt.hash(dto.password, 10);
    const user = await this.usersService.create({ ...dto, password: hashed });

    const token = this.signToken(user);
    return { user: this.sanitize(user), token };
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user) {
      throw UnauthorizedException.UNAUTHORIZED_ACCESS('Invalid credentials.');
    }

    const valid = await bcrypt.compare(dto.password, (user as any).password);
    if (!valid) {
      throw UnauthorizedException.UNAUTHORIZED_ACCESS('Invalid credentials.');
    }

    const token = this.signToken(user);
    return { user: this.sanitize(user), token };
  }

  private signToken(user: any): string {
    return this.jwtService.sign({ sub: user._id, email: user.email, role: user.role });
  }

  async getMe(userId: string) {
    const user = await this.usersService.findById(userId);
    return this.sanitize(user);
  }

  private sanitize(user: any) {
    const { password: _password, ...rest } = user.toObject ? user.toObject() : user;
    return rest;
  }
}
