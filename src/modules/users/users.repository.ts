import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { BaseRepository } from '../../common/repository/base.repository';
import { DatabaseModelNames } from '../../common/enums/db.enum';

@Injectable()
export class UsersRepository extends BaseRepository<UserDocument> {
  constructor(@InjectModel(DatabaseModelNames.USER) private userModel: Model<UserDocument>) {
    super(userModel);
  }

  async findByIdWithWishlist(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id).populate('wishlist').exec();
  }
}
