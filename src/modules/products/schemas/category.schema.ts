import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { DatabaseModelNames } from '../../../common/enums/db.enum';

export type CategoryDocument = Category & Document;

@Schema({ timestamps: true, collection: DatabaseModelNames.CATEGORY })
export class Category {
  @Prop({ required: true, unique: true }) name: string;

  @Prop() description: string;

  @Prop() image: string;

  @Prop({ default: true }) isActive: boolean;
}

export const CategorySchema = SchemaFactory.createForClass(Category);
