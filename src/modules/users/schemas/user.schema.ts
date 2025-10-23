
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ trim: true })
  firstName: string;

  @Prop({ trim: true })
  lastName: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ unique: true, sparse: true })
  phoneNumber: string;

  @Prop({ required: true })
  passwordHash: string;

  @Prop()
  profileImage: string;

  @Prop({
    type: String,
    enum: ['ADMIN', 'MEDICAL_PRO', 'COMPANY', 'INDIVIDUAL'],
    required: true,
  })
  role: string;

  @Prop({ default: false })
  isVerified: boolean;

  @Prop({
    type: String,
    enum: ['ACTIVE', 'SUSPENDED', 'PENDING'],
    default: 'PENDING',
  })
  status: string;

  @Prop()
  lastLogin: Date;

  @Prop({ trim: true })
  country: string;

  @Prop({ trim: true })
  state: string;

  @Prop()
  otp: string;

  @Prop()
  otpExpires: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
