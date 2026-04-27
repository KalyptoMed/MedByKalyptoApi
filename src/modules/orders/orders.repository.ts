import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './schemas/order.schema';
import { BaseRepository } from '../../common/repository/base.repository';
import { DatabaseModelNames } from '../../common/enums/db.enum';

@Injectable()
export class OrdersRepository extends BaseRepository<OrderDocument> {
  constructor(@InjectModel(DatabaseModelNames.ORDER) private orderModel: Model<OrderDocument>) {
    super(orderModel);
  }
}
