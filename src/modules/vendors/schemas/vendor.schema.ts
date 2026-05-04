import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { DatabaseModelNames } from '../../../common/enums/db.enum';

export type VendorDocument = Vendor & Document;

@Schema({ timestamps: true, collection: DatabaseModelNames.VENDOR })
export class Vendor {
  @Prop({ type: Types.ObjectId, ref: DatabaseModelNames.USER, required: true, unique: true }) userId: Types.ObjectId;

  @Prop({ required: true }) storeName: string;

  @Prop() storeDescription: string;

  @Prop() storeLogo: string;

  @Prop() storeBanner: string;

  @Prop() phone: string;

  @Prop() address: string;

  @Prop({ enum: ['pending', 'approved', 'suspended'], default: 'pending' }) status: string;

  @Prop({ default: 0 }) totalSales: number;

  @Prop({ default: 0 }) totalRevenue: number;

  @Prop({ default: 0 }) totalProducts: number;

  @Prop() cacNumber: string;

  @Prop() nafdacNumber: string;

  @Prop({ type: { bankName: String, accountName: String, accountNumber: String }, _id: false })
  bankAccount?: { bankName: string; accountName: string; accountNumber: string };
}

export const VendorSchema = SchemaFactory.createForClass(Vendor);
