import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Vendor, VendorDocument } from './schemas/vendor.schema';
import { BaseRepository } from '../../common/repository/base.repository';
import { DatabaseModelNames } from '../../common/enums/db.enum';

@Injectable()
export class VendorsRepository extends BaseRepository<VendorDocument> {
  constructor(@InjectModel(DatabaseModelNames.VENDOR) private vendorModel: Model<VendorDocument>) {
    super(vendorModel);
  }

  async findAllWithOwner(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      this.vendorModel
        .find()
        .populate('userId', 'firstName lastName email phone')
        .skip(skip)
        .limit(limit)
        .lean()
        .exec(),
      this.vendorModel.countDocuments(),
    ]);
    return { items, total, page, totalPages: Math.ceil(total / limit) };
  }
}
