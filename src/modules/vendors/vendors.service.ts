import { Injectable } from '@nestjs/common';
import { Types } from 'mongoose';
import { VendorsRepository } from './vendors.repository';
import { UpdateVendorDto } from './dto/update-vendor.dto';
import { BadRequestException } from '../../common/exceptions/bad-request.exception';
import { UsersService } from '../users/users.service';

@Injectable()
export class VendorsService {
  constructor(
    private readonly vendorsRepository: VendorsRepository,
    private readonly usersService: UsersService,
  ) {}

  async create(userId: string, data: Partial<any>) {
    const exists = await this.vendorsRepository.findOne({ userId });
    if (exists) {
      throw BadRequestException.RESOURCE_ALREADY_EXISTS('Vendor profile already exists.');
    }
    return this.vendorsRepository.create({ ...data, userId: new Types.ObjectId(userId) });
  }

  async findByUserId(userId: string) {
    return this.vendorsRepository.findOne({ userId });
  }

  async findById(id: string) {
    const vendor = await this.vendorsRepository.findById(id);
    if (!vendor) {
      throw BadRequestException.RESOURCE_NOT_FOUND('Vendor not found.');
    }
    return vendor;
  }

  async update(userId: string, dto: UpdateVendorDto) {
    return this.vendorsRepository.updateOne({ userId }, dto);
  }

  async approve(id: string, status: 'approved' | 'suspended') {
    return this.vendorsRepository.updateById(id, { status });
  }

  async getAll(page: number, limit: number) {
    const { items: users, total } = await this.usersService.getVendorUsers(page, limit);

    const userIds = (users as any[]).map((u: any) => new Types.ObjectId(u._id));
    const profiles = await this.vendorsRepository.findMany({ userId: { $in: userIds } });
    const profileMap = new Map((profiles as any[]).map((p: any) => [p.userId.toString(), p]));

    const items = (users as any[]).map((user: any) => ({
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      isActive: user.isActive,
      isVerified: user.isVerified,
      createdAt: user.createdAt,
      profile: profileMap.get(user._id.toString()) ?? null,
    }));

    return { items, total, page, totalPages: Math.ceil(total / limit) };
  }

  async getDashboardStats(userId: string) {
    const vendor = await this.findByUserId(userId);
    return {
      totalSales: (vendor as any).totalSales,
      totalRevenue: (vendor as any).totalRevenue,
      totalProducts: (vendor as any).totalProducts,
    };
  }
}
