import { IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateVendorDto {
  @ApiPropertyOptional() @IsOptional() @IsString() storeName?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() storeDescription?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() phone?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() address?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() cacNumber?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() nafdacNumber?: string;
}

export class ApproveVendorDto {
  @ApiPropertyOptional() @IsOptional() @IsString() status: 'approved' | 'suspended';
}
