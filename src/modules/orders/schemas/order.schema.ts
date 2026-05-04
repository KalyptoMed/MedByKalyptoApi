import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { DatabaseModelNames } from '../../../common/enums/db.enum';

export type OrderDocument = Order & Document;

@Schema({ timestamps: true, collection: DatabaseModelNames.ORDER })
export class Order {
  @Prop({ type: Types.ObjectId, ref: DatabaseModelNames.USER, required: true }) userId: Types.ObjectId;

  @Prop([
    {
      productId: { type: Types.ObjectId, ref: DatabaseModelNames.PRODUCT },
      vendorId: { type: Types.ObjectId, ref: DatabaseModelNames.VENDOR },
      name: String,
      quantity: Number,
      price: Number,
      image: String,
    },
  ])
  items: any[];

  @Prop({ required: true }) totalAmount: number;

  @Prop({ enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'], default: 'pending' })
  status: string;

  @Prop({ enum: ['pending', 'awaiting_confirmation', 'paid', 'failed', 'refunded'], default: 'pending' }) paymentStatus: string;

  @Prop({ enum: ['paystack', 'bank_transfer'], default: 'paystack' }) paymentMethod: string;

  @Prop() paymentReference: string;

  @Prop() paymentEvidence: string;

  @Prop({ type: Object }) shippingAddress: { street: string; city: string; state: string; country: string; postalCode: string };

  @Prop() deliveryNotes: string;

  @Prop() trackingNumber: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
