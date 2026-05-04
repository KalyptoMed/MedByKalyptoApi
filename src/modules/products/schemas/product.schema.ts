import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { DatabaseModelNames } from '../../../common/enums/db.enum';

export type ProductDocument = Product & Document;

@Schema({ timestamps: true, collection: DatabaseModelNames.PRODUCT })
export class Product {
  @Prop({ type: Types.ObjectId, ref: DatabaseModelNames.VENDOR, required: true }) vendorId: Types.ObjectId;

  @Prop({ required: true }) name: string;

  @Prop() description: string;

  @Prop({ required: true }) price: number;

  @Prop() comparePrice: number;

  @Prop({ required: true, min: 0 }) stock: number;

  @Prop({ type: String }) category: string;

  @Prop([String]) images: string[];

  @Prop() nafdacNumber: string;

  @Prop() manufacturer: string;

  @Prop() dosage: string;

  @Prop() expiryDate: Date;

  @Prop({ enum: ['active', 'draft', 'out_of_stock', 'archived'], default: 'draft' }) status: string;

  @Prop({ default: 0 }) totalSold: number;

  @Prop({ default: 0 }) rating: number;

  @Prop({ default: 0 }) reviewCount: number;

  @Prop() sku: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
ProductSchema.index({ name: 'text', description: 'text' });
