import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { OrdersRepository } from './orders.repository';
import { Order, OrderSchema } from './schemas/order.schema';
import { DatabaseModelNames } from '../../common/enums/db.enum';

@Module({
  imports: [MongooseModule.forFeature([{ name: DatabaseModelNames.ORDER, schema: OrderSchema }])],
  providers: [OrdersService, OrdersRepository],
  controllers: [OrdersController],
  exports: [OrdersService],
})
export class OrdersModule {}
