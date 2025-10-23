import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../users/schemas/user.schema';
import { SignUpDto, LoginDto, VerifyAccountDto } from './dto/auth.dto';
import * as bcrypt from 'bcrypt';
import { MailerService } from '../mailer/mailer.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { DatabaseModelNames } from 'src/shared/enums';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(DatabaseModelNames.USER) private readonly userModel: Model<UserDocument>,
    private readonly mailerService: MailerService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async signup(signUpDto: SignUpDto) {
    const { email, password, ...rest } = signUpDto;

    const existingUser = await this.userModel.findOne({ email });
    if (existingUser) {
      throw new UnauthorizedException('User with this email already exists');
    }

    const salt = await bcrypt.genSalt();
    const passwordHash = await bcrypt.hash(password, salt);

    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    const user = new this.userModel({
      ...rest,
      email,
      passwordHash,
      otp,
      otpExpires,
      role: 'INDIVIDUAL', // default role
    });

    await user.save();
    // await this.mailerService.(email, 'Account Verification', `Your OTP is: ${otp}`);

    return { message: 'User created successfully. Please check your email for verification code.' };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;
    const user = await this.userModel.findOne({ email });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.isVerified) {
      throw new UnauthorizedException('Account not verified');
    }

    const payload = { sub: user._id, email: user.email };
    const accessToken = this.jwtService.sign(payload);

    user.lastLogin = new Date();
    await user.save();

    return { accessToken };
  }

  async verifyAccount(verifyAccountDto: VerifyAccountDto) {
    const { email, otp } = verifyAccountDto;
    const user = await this.userModel.findOne({ email });

    if (!user) {
      throw new UnauthorizedException('Invalid user');
    }

    if (user.otp !== otp || user.otpExpires < new Date()) {
      throw new UnauthorizedException('Invalid or expired OTP');
    }

    user.isVerified = true;
    user.status = 'ACTIVE';
    user.otp = undefined;
    user.otpExpires = undefined;

    await user.save();

    return { message: 'Account verified successfully' };
  }
}
