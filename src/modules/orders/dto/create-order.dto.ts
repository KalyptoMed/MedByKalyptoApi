import { IsArray, IsNotEmpty, IsObject, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateOrderDto {
  @ApiProperty() @IsArray() @IsNotEmpty() items: any[];

  @ApiProperty() @IsObject() shippingAddress: { street: string; city: string; state: string; country: string; postalCode: string };

  @ApiPropertyOptional() @IsOptional() @IsString() deliveryNotes?: string;

  @ApiPropertyOptional() @IsOptional() @IsString() paymentReference?: string;

  @ApiPropertyOptional({ enum: ['paystack', 'bank_transfer'] }) @IsOptional() @IsString() paymentMethod?: string;
}

export class UpdateOrderStatusDto {
  @ApiProperty({ enum: ['confirmed', 'processing', 'shipped', 'delivered', 'cancelled'] })
  @IsString()
  status: string;
}
