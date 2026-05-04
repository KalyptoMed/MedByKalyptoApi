import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { VendorsService } from './vendors.service';
import { UpdateVendorDto, ApproveVendorDto } from './dto/update-vendor.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('Vendors')
@ApiBearerAuth()
@Controller('vendors')
export class VendorsController {
  constructor(private vendorsService: VendorsService) {}

  @Post('onboard')
  @Roles('vendor')
  @ApiOperation({ summary: 'Create vendor profile' })
  onboard(@CurrentUser() user: any, @Body() dto: UpdateVendorDto) {
    return this.vendorsService.create(user._id, dto);
  }

  @Get('me')
  @Roles('vendor')
  @ApiOperation({ summary: 'Get my vendor profile' })
  getMe(@CurrentUser() user: any) {
    return this.vendorsService.findByUserId(user._id);
  }

  @Get('me/stats')
  @Roles('vendor')
  @ApiOperation({ summary: 'Get vendor dashboard stats' })
  getStats(@CurrentUser() user: any) {
    return this.vendorsService.getDashboardStats(user._id);
  }

  @Patch('me')
  @Roles('vendor')
  @ApiOperation({ summary: 'Update vendor profile' })
  update(@CurrentUser() user: any, @Body() dto: UpdateVendorDto) {
    return this.vendorsService.update(user._id, dto);
  }

  @Get()
  @Roles('admin')
  @ApiOperation({ summary: 'Get all vendors (admin)' })
  getAll(@Query('page') page = 1, @Query('limit') limit = 20) {
    return this.vendorsService.getAll(+page, +limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get vendor public info by ID (any authenticated user)' })
  getById(@Param('id') id: string) {
    return this.vendorsService.findById(id);
  }

  @Patch(':id/approve')
  @Roles('admin')
  @ApiOperation({ summary: 'Approve or suspend a vendor (admin)' })
  approve(@Param('id') id: string, @Body() dto: ApproveVendorDto) {
    return this.vendorsService.approve(id, dto.status);
  }
}
