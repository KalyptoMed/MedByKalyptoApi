import { IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class BankAccountDto {
  @ApiPropertyOptional() @IsOptional() @IsString() bankName?: string;

  @ApiPropertyOptional() @IsOptional() @IsString() accountName?: string;

  @ApiPropertyOptional() @IsOptional() @IsString() accountNumber?: string;
}

export class UpdateVendorDto {
  @ApiPropertyOptional() @IsOptional() @IsString() storeName?: string;

  @ApiPropertyOptional() @IsOptional() @IsString() storeDescription?: string;

  @ApiPropertyOptional() @IsOptional() @IsString() phone?: string;

  @ApiPropertyOptional() @IsOptional() @IsString() address?: string;

  @ApiPropertyOptional() @IsOptional() @IsString() cacNumber?: string;

  @ApiPropertyOptional() @IsOptional() @IsString() nafdacNumber?: string;

  @ApiPropertyOptional({ type: BankAccountDto }) @IsOptional() @ValidateNested() @Type(() => BankAccountDto) bankAccount?: BankAccountDto;
}

export class ApproveVendorDto {
  @ApiPropertyOptional() @IsOptional() @IsString() status: 'approved' | 'suspended';
}
