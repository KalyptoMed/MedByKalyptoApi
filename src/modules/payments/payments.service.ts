import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { OrdersService } from '../orders/orders.service';

@Injectable()
export class PaymentsService {
  constructor(
    private configService: ConfigService,
    private ordersService: OrdersService,
  ) {}

  async initializePayment(orderId: string, email: string, amountKobo: number) {
    const secret = this.configService.get<string>('development.paystack.secretKey');
    const response = await axios.post(
      'https://api.paystack.co/transaction/initialize',
      { email, amount: amountKobo, reference: `MED-${orderId}-${Date.now()}`, metadata: { orderId } },
      { headers: { Authorization: `Bearer ${secret}` } },
    );
    return response.data.data;
  }

  async verifyPayment(reference: string) {
    const secret = this.configService.get<string>('development.paystack.secretKey');
    const response = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      { headers: { Authorization: `Bearer ${secret}` } },
    );
    const { status, metadata } = response.data.data;
    if (status === 'success' && metadata?.orderId) {
      await this.ordersService.updateStatus(metadata.orderId, { status: 'confirmed' });
    }
    return response.data.data;
  }
}
