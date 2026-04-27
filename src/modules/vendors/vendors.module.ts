import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { VendorsService } from './vendors.service';
import { VendorsController } from './vendors.controller';
import { VendorsRepository } from './vendors.repository';
import { Vendor, VendorSchema } from './schemas/vendor.schema';
import { DatabaseModelNames } from '../../common/enums/db.enum';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: DatabaseModelNames.VENDOR, schema: VendorSchema }]),
    UsersModule,
  ],
  providers: [VendorsService, VendorsRepository],
  controllers: [VendorsController],
  exports: [VendorsService],
})
export class VendorsModule {}
