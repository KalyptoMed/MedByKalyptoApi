import { IsArray, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @ApiProperty() @IsString() @IsNotEmpty() name: string;

  @ApiPropertyOptional() @IsOptional() @IsString() description?: string;

  @ApiProperty() @IsNumber() @Min(0) @Type(() => Number) price: number;

  @ApiPropertyOptional() @IsOptional() @IsNumber() @Min(0) @Type(() => Number) comparePrice?: number;

  @ApiProperty() @IsNumber() @Min(0) @Type(() => Number) stock: number;

  @ApiPropertyOptional() @IsOptional() @IsString() category?: string;

  @ApiPropertyOptional({ type: [String] }) @IsOptional() @IsArray() images?: string[];

  @ApiPropertyOptional() @IsOptional() @IsString() nafdacNumber?: string;

  @ApiPropertyOptional() @IsOptional() @IsString() manufacturer?: string;

  @ApiPropertyOptional() @IsOptional() @IsString() dosage?: string;

  @ApiPropertyOptional() @IsOptional() @IsString() sku?: string;

  @ApiPropertyOptional({ enum: ['active', 'draft'] }) @IsOptional() @IsEnum(['active', 'draft']) status?: string;
}
