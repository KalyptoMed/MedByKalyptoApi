import { Injectable } from '@nestjs/common';
import { Types } from 'mongoose';
import { ProductsRepository } from './products.repository';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto, BulkUpdateProductDto, BulkDeleteProductDto } from './dto/update-product.dto';
import { BadRequestException } from '../../common/exceptions/bad-request.exception';
import { ForbiddenException } from '../../common/exceptions/forbidden.exception';
import { VendorsService } from '../vendors/vendors.service';

@Injectable()
export class ProductsService {
  constructor(
    private readonly productsRepository: ProductsRepository,
    private readonly vendorsService: VendorsService,
  ) {}

  private async assertVendorApproved(userId: string) {
    const vendor = await this.vendorsService.findByUserId(userId);
    if (!vendor) {
      throw BadRequestException.RESOURCE_NOT_FOUND('Vendor profile not found. Please complete onboarding.');
    }
    if ((vendor as any).status !== 'approved') {
      throw ForbiddenException.MISSING_PERMISSIONS(
        'Your vendor account is pending approval. You cannot manage products until approved by an admin.',
      );
    }
  }

  async create(vendorId: string, dto: CreateProductDto) {
    await this.assertVendorApproved(vendorId);
    return this.productsRepository.create({ ...dto, vendorId: new Types.ObjectId(vendorId) });
  }

  async findById(id: string) {
    const product = await this.productsRepository.findById(id);
    if (!product) {
      throw BadRequestException.RESOURCE_NOT_FOUND('Product not found.');
    }
    return product;
  }

  async getAll(page: number, limit: number, category?: string, search?: string) {
    if (search) {
      return this.productsRepository.search(search, page, limit);
    }
    const filter: any = { status: 'active' };
    if (category) {
      filter.category = category;
    }
    return this.productsRepository.findWithPagination(filter, page, limit);
  }

  async getVendorProducts(vendorId: string, page: number, limit: number) {
    return this.productsRepository.findWithPagination({ vendorId }, page, limit);
  }

  async update(id: string, vendorId: string, dto: UpdateProductDto) {
    await this.assertVendorApproved(vendorId);
    const product = await this.productsRepository.findOne({ _id: id, vendorId });
    if (!product) {
      throw BadRequestException.RESOURCE_NOT_FOUND('Product not found or not owned by this vendor.');
    }
    return this.productsRepository.updateById(id, dto);
  }

  async bulkUpdate(vendorId: string, dto: BulkUpdateProductDto) {
    await this.assertVendorApproved(vendorId);
    const results = await Promise.all(dto.products.map(({ id, data }) => this.productsRepository.updateOne({ _id: id, vendorId }, data)));
    return { updated: results.filter(Boolean).length };
  }

  async bulkDelete(vendorId: string, dto: BulkDeleteProductDto) {
    await this.assertVendorApproved(vendorId);
    const deleted = await this.productsRepository.updateMany({ _id: { $in: dto.ids }, vendorId }, { status: 'archived' });
    return { archived: deleted };
  }

  async delete(id: string, vendorId: string) {
    await this.assertVendorApproved(vendorId);
    const product = await this.productsRepository.findOne({ _id: id, vendorId });
    if (!product) {
      throw BadRequestException.RESOURCE_NOT_FOUND('Product not found.');
    }
    return this.productsRepository.updateById(id, { status: 'archived' });
  }
}
