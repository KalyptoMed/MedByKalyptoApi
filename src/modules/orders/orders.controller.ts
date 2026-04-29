import {
  Body, Controller, Get, Param, Patch, Post, Query,
  UploadedFile, UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiTags, ApiOperation, ApiConsumes } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto, UpdateOrderStatusDto } from './dto/create-order.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('Orders')
@ApiBearerAuth()
@Controller('orders')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @Post()
  @ApiOperation({ summary: 'Place an order' })
  create(@CurrentUser() user: any, @Body() dto: CreateOrderDto) {
    return this.ordersService.create(user._id, dto);
  }

  @Get('my-orders')
  @ApiOperation({ summary: 'Get my orders (user)' })
  getMyOrders(@CurrentUser() user: any, @Query('page') page = 1, @Query('limit') limit = 20) {
    return this.ordersService.getUserOrders(user._id, +page, +limit);
  }

  @Get('vendor/orders')
  @Roles('vendor')
  @ApiOperation({ summary: 'Get vendor orders' })
  getVendorOrders(@CurrentUser() user: any, @Query('page') page = 1, @Query('limit') limit = 20) {
    return this.ordersService.getVendorOrders(user._id, +page, +limit);
  }

  @Get('vendor/transactions')
  @Roles('vendor')
  @ApiOperation({ summary: 'Get vendor transactions (paid orders)' })
  getTransactions(@CurrentUser() user: any, @Query('page') page = 1, @Query('limit') limit = 20) {
    return this.ordersService.getVendorTransactions(user._id, +page, +limit);
  }

  @Get()
  @Roles('admin')
  @ApiOperation({ summary: 'Get all orders (admin)' })
  getAll(@Query('page') page = 1, @Query('limit') limit = 20) {
    return this.ordersService.getAllOrders(+page, +limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get order by ID' })
  findOne(@Param('id') id: string) {
    return this.ordersService.findById(id);
  }

  @Patch(':id/status')
  @Roles('vendor', 'admin')
  @ApiOperation({ summary: 'Update order status' })
  updateStatus(@Param('id') id: string, @Body() dto: UpdateOrderStatusDto) {
    return this.ordersService.updateStatus(id, dto);
  }

  @Patch(':id/evidence')
  @ApiOperation({ summary: 'Upload bank transfer payment evidence' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('evidence'))
  uploadEvidence(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.ordersService.uploadEvidence(id, file);
  }

  @Patch(':id/confirm-payment')
  @Roles('vendor', 'admin')
  @ApiOperation({ summary: 'Confirm bank transfer payment (vendor/admin)' })
  confirmPayment(@Param('id') id: string) {
    return this.ordersService.confirmPayment(id);
  }
}
