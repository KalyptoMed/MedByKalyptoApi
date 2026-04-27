import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto, BulkUpdateProductDto, BulkDeleteProductDto } from './dto/update-product.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('Products')
@ApiBearerAuth()
@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Get all active products (public)' })
  getAll(@Query('page') page = 1, @Query('limit') limit = 20, @Query('category') category?: string, @Query('search') search?: string) {
    return this.productsService.getAll(+page, +limit, category, search);
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Get product by ID (public)' })
  findOne(@Param('id') id: string) {
    return this.productsService.findById(id);
  }

  @Post()
  @Roles('vendor')
  @ApiOperation({ summary: 'Create a product' })
  create(@CurrentUser() user: any, @Body() dto: CreateProductDto) {
    return this.productsService.create(user._id, dto);
  }

  @Get('vendor/my-products')
  @Roles('vendor')
  @ApiOperation({ summary: 'Get all my products as vendor' })
  getMyProducts(@CurrentUser() user: any, @Query('page') page = 1, @Query('limit') limit = 20) {
    return this.productsService.getVendorProducts(user._id, +page, +limit);
  }

  @Patch(':id')
  @Roles('vendor')
  @ApiOperation({ summary: 'Update a product' })
  update(@Param('id') id: string, @CurrentUser() user: any, @Body() dto: UpdateProductDto) {
    return this.productsService.update(id, user._id, dto);
  }

  @Patch('bulk/update')
  @Roles('vendor')
  @ApiOperation({ summary: 'Bulk update products (spreadsheet save)' })
  bulkUpdate(@CurrentUser() user: any, @Body() dto: BulkUpdateProductDto) {
    return this.productsService.bulkUpdate(user._id, dto);
  }

  @Patch('bulk/delete')
  @Roles('vendor')
  @ApiOperation({ summary: 'Bulk archive products' })
  bulkDelete(@CurrentUser() user: any, @Body() dto: BulkDeleteProductDto) {
    return this.productsService.bulkDelete(user._id, dto);
  }

  @Delete(':id')
  @Roles('vendor')
  @ApiOperation({ summary: 'Archive a product' })
  delete(@Param('id') id: string, @CurrentUser() user: any) {
    return this.productsService.delete(id, user._id);
  }
}
