import { Injectable } from '@nestjs/common';
import { Types } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { UsersRepository } from './users.repository';
import { UpdateUserDto, ChangePasswordDto } from './dto/update-user.dto';
import { BadRequestException } from '../../common/exceptions/bad-request.exception';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async create(data: any) {
    return this.usersRepository.create(data);
  }

  async findByEmail(email: string) {
    return this.usersRepository.findOne({ email: email.toLowerCase() });
  }

  async findById(id: string) {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw BadRequestException.RESOURCE_NOT_FOUND('User not found.');
    }
    return user;
  }

  async updateProfile(id: string, dto: UpdateUserDto) {
    return this.usersRepository.updateById(id, dto);
  }

  async changePassword(id: string, dto: ChangePasswordDto) {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw BadRequestException.RESOURCE_NOT_FOUND('User not found.');
    }
    const valid = await bcrypt.compare(dto.currentPassword, user.password);
    if (!valid) {
      throw BadRequestException.UNAUTHORIZED_ACCESS('Current password is incorrect.');
    }
    const hashed = await bcrypt.hash(dto.newPassword, 10);
    return this.usersRepository.updateById(id, { password: hashed });
  }

  async getAllUsers(page: number, limit: number) {
    return this.usersRepository.findWithPagination({}, page, limit);
  }

  async getVendorUsers(page: number, limit: number) {
    return this.usersRepository.findWithPagination({ role: 'vendor' }, page, limit);
  }

  async deactivate(id: string) {
    return this.usersRepository.updateById(id, { isActive: false });
  }

  // ── Addresses ──────────────────────────────────────────────────────────────

  async getAddresses(userId: string) {
    const user = await this.usersRepository.findById(userId);
    return (user as any)?.addresses ?? [];
  }

  async addAddress(userId: string, dto: { label?: string; street: string; city: string; state: string; isDefault?: boolean }) {
    const existing = await this.getAddresses(userId);
    const isFirst = existing.length === 0;
    const makeDefault = isFirst || dto.isDefault;

    if (makeDefault) {
      await this.usersRepository.updateById(userId, {
        $set: { 'addresses.$[].isDefault': false },
      });
    }

    return this.usersRepository.updateById(userId, {
      $push: { addresses: { ...dto, isDefault: makeDefault ?? false } },
    });
  }

  async deleteAddress(userId: string, addressId: string) {
    return this.usersRepository.updateById(userId, {
      $pull: { addresses: { _id: new Types.ObjectId(addressId) } } as any,
    });
  }

  async setDefaultAddress(userId: string, addressId: string) {
    const user = await this.usersRepository.findById(userId);
    const addresses = ((user as any)?.addresses ?? []).map((a: any) => ({
      ...a.toObject(),
      isDefault: a._id.toString() === addressId,
    }));
    return this.usersRepository.updateById(userId, { addresses });
  }

  // ── Wishlist ───────────────────────────────────────────────────────────────

  async getWishlist(userId: string) {
    const user = await this.usersRepository.findByIdWithWishlist(userId);
    return (user as any)?.wishlist ?? [];
  }

  async addToWishlist(userId: string, productId: string) {
    return this.usersRepository.updateById(userId, {
      $addToSet: { wishlist: new Types.ObjectId(productId) } as any,
    });
  }

  async removeFromWishlist(userId: string, productId: string) {
    return this.usersRepository.updateById(userId, {
      $pull: { wishlist: new Types.ObjectId(productId) } as any,
    });
  }
}
