import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { UpdateUserDto, ChangePasswordDto } from './dto/update-user.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';

class AddAddressDto {
  @ApiPropertyOptional() @IsOptional() @IsString() label?: string;

  @IsString() street: string;

  @IsString() city: string;

  @IsString() state: string;

  @ApiPropertyOptional() @IsOptional() @IsBoolean() isDefault?: boolean;
}

@ApiTags('Users')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('me')
  @ApiOperation({ summary: 'Get current user profile' })
  getMe(@CurrentUser() user: any) {
    return this.usersService.findById(user._id);
  }

  @Patch('me')
  @ApiOperation({ summary: 'Update current user profile' })
  updateMe(@CurrentUser() user: any, @Body() dto: UpdateUserDto) {
    return this.usersService.updateProfile(user._id, dto);
  }

  @Patch('me/password')
  @ApiOperation({ summary: 'Change current user password' })
  changePassword(@CurrentUser() user: any, @Body() dto: ChangePasswordDto) {
    return this.usersService.changePassword(user._id, dto);
  }

  // ── Addresses ──────────────────────────────────────────────────────────────

  @Get('me/addresses')
  @ApiOperation({ summary: 'Get my delivery addresses' })
  getAddresses(@CurrentUser() user: any) {
    return this.usersService.getAddresses(user._id);
  }

  @Post('me/addresses')
  @ApiOperation({ summary: 'Add a delivery address' })
  addAddress(@CurrentUser() user: any, @Body() dto: AddAddressDto) {
    return this.usersService.addAddress(user._id, dto);
  }

  @Delete('me/addresses/:id')
  @ApiOperation({ summary: 'Delete a delivery address' })
  deleteAddress(@CurrentUser() user: any, @Param('id') id: string) {
    return this.usersService.deleteAddress(user._id, id);
  }

  @Patch('me/addresses/:id/default')
  @ApiOperation({ summary: 'Set an address as default' })
  setDefault(@CurrentUser() user: any, @Param('id') id: string) {
    return this.usersService.setDefaultAddress(user._id, id);
  }

  // ── Wishlist ───────────────────────────────────────────────────────────────

  @Get('me/wishlist')
  @ApiOperation({ summary: 'Get my wishlist' })
  getWishlist(@CurrentUser() user: any) {
    return this.usersService.getWishlist(user._id);
  }

  @Post('me/wishlist/:productId')
  @ApiOperation({ summary: 'Add product to wishlist' })
  addToWishlist(@CurrentUser() user: any, @Param('productId') productId: string) {
    return this.usersService.addToWishlist(user._id, productId);
  }

  @Delete('me/wishlist/:productId')
  @ApiOperation({ summary: 'Remove product from wishlist' })
  removeFromWishlist(@CurrentUser() user: any, @Param('productId') productId: string) {
    return this.usersService.removeFromWishlist(user._id, productId);
  }

  // ── Admin ──────────────────────────────────────────────────────────────────

  @Get()
  @Roles('admin')
  @ApiOperation({ summary: 'Get all users (admin)' })
  getAll(@Query('page') page = 1, @Query('limit') limit = 20) {
    return this.usersService.getAllUsers(+page, +limit);
  }

  @Patch(':id/deactivate')
  @Roles('admin')
  @ApiOperation({ summary: 'Deactivate a user (admin)' })
  deactivate(@Param('id') id: string) {
    return this.usersService.deactivate(id);
  }
}
