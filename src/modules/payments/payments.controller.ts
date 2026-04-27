import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('Payments')
@ApiBearerAuth()
@Controller('payments')
export class PaymentsController {
  constructor(private paymentsService: PaymentsService) {}

  @Post('initialize')
  @ApiOperation({ summary: 'Initialize Paystack payment' })
  initialize(@Body() body: { orderId: string; amount: number }, @CurrentUser() user: any) {
    return this.paymentsService.initializePayment(body.orderId, user.email, body.amount * 100);
  }

  @Public()
  @Get('verify/:reference')
  @ApiOperation({ summary: 'Verify Paystack payment' })
  verify(@Param('reference') reference: string) {
    return this.paymentsService.verifyPayment(reference);
  }
}
