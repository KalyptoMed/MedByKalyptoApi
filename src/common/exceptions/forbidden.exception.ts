import { ApiProperty } from '@nestjs/swagger';
import { HttpException, HttpStatus } from '@nestjs/common';
import { ExceptionConstants } from './exceptions.constants';
import { IException, IHttpForbiddenExceptionResponse } from './exceptions.interface';

export class ForbiddenException extends HttpException {
  @ApiProperty({ enum: ExceptionConstants.ForbiddenCodes })
  code: number;

  @ApiProperty()
  message: string;

  @ApiProperty()
  description: string;

  constructor(exception: IException) {
    super(exception.message, HttpStatus.FORBIDDEN, { description: exception.description });
    this.message = exception.message;
    this.description = exception.description || 'Forbidden Exception';
    this.code = exception.code || ExceptionConstants.ForbiddenCodes.FORBIDDEN;
  }

  generateHttpResponseBody = (message?: string): IHttpForbiddenExceptionResponse => ({
    code: this.code,
    message: message || this.message,
    success: false,
  });

  static FORBIDDEN = (msg?: string) =>
    new ForbiddenException({
      message: msg || 'Access to this resource is forbidden.',
      code: ExceptionConstants.ForbiddenCodes.FORBIDDEN,
      success: false,
    });

  static MISSING_PERMISSIONS = (msg?: string) =>
    new ForbiddenException({
      message: msg || 'You do not have permission to perform this action.',
      code: ExceptionConstants.ForbiddenCodes.MISSING_PERMISSIONS,
      success: false,
    });
}
