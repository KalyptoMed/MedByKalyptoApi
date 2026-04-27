import { PartialType } from '@nestjs/mapped-types';
import { IsArray, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { CreateProductDto } from './create-product.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) {}

export class BulkUpdateProductDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsArray()
  products: { id: string; data: Partial<UpdateProductDto> }[];
}

export class BulkDeleteProductDto {
  @ApiPropertyOptional({ type: [String] })
  @IsArray()
  @IsString({ each: true })
  ids: string[];
}
