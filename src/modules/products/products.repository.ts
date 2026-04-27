import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './schemas/product.schema';
import { BaseRepository } from '../../common/repository/base.repository';
import { DatabaseModelNames } from '../../common/enums/db.enum';

@Injectable()
export class ProductsRepository extends BaseRepository<ProductDocument> {
  constructor(@InjectModel(DatabaseModelNames.PRODUCT) private productModel: Model<ProductDocument>) {
    super(productModel);
  }

  async search(query: string, page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const filter = { $text: { $search: query }, status: 'active' };
    const [data, total] = await Promise.all([
      this.productModel.find(filter).skip(skip).limit(limit).populate('category').exec(),
      this.productModel.countDocuments(filter),
    ]);
    return { data, total, page, totalPages: Math.ceil(total / limit) };
  }
}
