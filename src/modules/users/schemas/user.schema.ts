import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { DatabaseModelNames } from '../../../common/enums/db.enum';

export type UserDocument = User & Document;

@Schema({ _id: true })
export class Address {
  @Prop({ default: '' }) label: string;

  @Prop({ required: true }) street: string;

  @Prop({ required: true }) city: string;

  @Prop({ required: true }) state: string;

  @Prop({ default: false }) isDefault: boolean;
}
export const AddressSchema = SchemaFactory.createForClass(Address);

@Schema({ timestamps: true, collection: DatabaseModelNames.USER })
export class User {
  @Prop({ required: true }) firstName: string;

  @Prop({ required: true }) lastName: string;

  @Prop({ required: true, unique: true, lowercase: true }) email: string;

  @Prop({ required: true }) password: string;

  @Prop({ enum: ['user', 'vendor', 'admin'], default: 'user' }) role: string;

  @Prop({ default: false }) isVerified: boolean;

  @Prop() phone: string;

  @Prop() avatar: string;

  @Prop({ default: true }) isActive: boolean;

  @Prop({ type: [AddressSchema], default: [] }) addresses: Address[];

  @Prop({ type: [{ type: Types.ObjectId, ref: DatabaseModelNames.PRODUCT }], default: [] }) wishlist: Types.ObjectId[];
}

export const UserSchema = SchemaFactory.createForClass(User);
