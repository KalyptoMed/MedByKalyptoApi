import { ApiProperty } from '@nestjs/swagger';
import { HttpException, HttpStatus } from '@nestjs/common';
import { ExceptionConstants } from './exceptions.constants';
import { IException, IHttpInternalServerErrorExceptionResponse } from './exceptions.interface';

export class InternalServerErrorException extends HttpException {
  @ApiProperty({ enum: ExceptionConstants.InternalServerErrorCodes })
  code: number;

  @ApiProperty()
  message: string;

  @ApiProperty()
  description: string;

  @ApiProperty({ example: false })
  success: boolean;

  constructor(exception: IException) {
    super(exception.message, HttpStatus.INTERNAL_SERVER_ERROR, { description: exception.description });
    this.message = exception.message;
    this.description = exception.description || 'The server encountered an unexpected condition.';
    this.code = exception.code || ExceptionConstants.InternalServerErrorCodes.UNEXPECTED_ERROR;
    this.success = false;
  }

  generateHttpResponseBody = (message?: string): IHttpInternalServerErrorExceptionResponse => ({
    code: this.code,
    message: message || this.message,
    success: false,
  });

  static INTERNAL_SERVER_ERROR = (_error: any) =>
    new InternalServerErrorException({
      message: 'Something went wrong on our end. Please try again later.',
      code: ExceptionConstants.InternalServerErrorCodes.INTERNAL_SERVER_ERROR,
      success: false,
    });

  static UNEXPECTED_ERROR = (_error: any) =>
    new InternalServerErrorException({
      message: 'An unexpected error occurred while processing the request.',
      code: ExceptionConstants.InternalServerErrorCodes.UNEXPECTED_ERROR,
      success: false,
    });
}
