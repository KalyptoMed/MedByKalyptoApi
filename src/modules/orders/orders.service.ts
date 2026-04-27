import { Injectable } from '@nestjs/common';
import { Types } from 'mongoose';
import { OrdersRepository } from './orders.repository';
import { CreateOrderDto, UpdateOrderStatusDto } from './dto/create-order.dto';
import { BadRequestException } from '../../common/exceptions/bad-request.exception';

@Injectable()
export class OrdersService {
  constructor(private readonly ordersRepository: OrdersRepository) {}

  async create(userId: string, dto: CreateOrderDto) {
    const totalAmount = dto.items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);
    return this.ordersRepository.create({ ...dto, userId: new Types.ObjectId(userId), totalAmount });
  }

  async findById(id: string) {
    const order = await this.ordersRepository.findById(id);
    if (!order) throw BadRequestException.RESOURCE_NOT_FOUND('Order not found.');
    return order;
  }

  async getUserOrders(userId: string, page: number, limit: number) {
    return this.ordersRepository.findWithPagination({ userId }, page, limit);
  }

  async getVendorOrders(vendorId: string, page: number, limit: number) {
    return this.ordersRepository.findWithPagination({ 'items.vendorId': vendorId }, page, limit);
  }

  async getAllOrders(page: number, limit: number) {
    return this.ordersRepository.findWithPagination({}, page, limit);
  }

  async updateStatus(id: string, dto: UpdateOrderStatusDto) {
    return this.ordersRepository.updateById(id, { status: dto.status });
  }

  async getVendorTransactions(vendorId: string, page: number, limit: number) {
    return this.ordersRepository.findWithPagination(
      { 'items.vendorId': vendorId, paymentStatus: 'paid' },
      page, limit,
    );
  }
}
