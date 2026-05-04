import { ApiProperty } from '@nestjs/swagger';
import { HttpException, HttpStatus } from '@nestjs/common';
import { ExceptionConstants } from './exceptions.constants';
import { IException, IHttpBadRequestExceptionResponse } from './exceptions.interface';

export class BadRequestException extends HttpException {
  @ApiProperty({ enum: ExceptionConstants.BadRequestCodes })
  code: number;

  @ApiProperty({ example: 'Bad Request' })
  message: string;

  @ApiProperty({ example: 'The input provided was invalid' })
  description: string;

  @ApiProperty({ example: false })
  success: boolean;

  constructor(exception: IException) {
    super(exception.message, HttpStatus.BAD_REQUEST, { description: exception.description });
    this.message = exception.message;
    this.code = exception.code || ExceptionConstants.BadRequestCodes.UNEXPECTED_ERROR;
    this.success = false;
  }

  generateHttpResponseBody = (message?: string): IHttpBadRequestExceptionResponse => ({
    code: this.code,
    message: message || this.message,
    success: false,
  });

  static HTTP_REQUEST_TIMEOUT = () =>
    new BadRequestException({
      message: 'HTTP Request Timeout',
      code: ExceptionConstants.BadRequestCodes.HTTP_REQUEST_TIMEOUT,
      success: false,
    });

  static UNAUTHORIZED_ACCESS = (msg?: string) =>
    new BadRequestException({
      message: msg || 'Unauthorized access or insufficient permissions.',
      code: ExceptionConstants.BadRequestCodes.UNAUTHORIZED_ACCESS,
      success: false,
    });

  static RESOURCE_ALREADY_EXISTS = (msg?: string) =>
    new BadRequestException({
      message: msg || 'Resource Already Exists',
      code: ExceptionConstants.BadRequestCodes.RESOURCE_ALREADY_EXISTS,
      success: false,
    });

  static RESOURCE_NOT_FOUND = (msg?: string) =>
    new BadRequestException({
      message: msg || 'Resource Not Found',
      code: ExceptionConstants.BadRequestCodes.RESOURCE_NOT_FOUND,
      success: false,
    });

  static VALIDATION_ERROR = (msg?: string) =>
    new BadRequestException({
      message: msg || 'Validation Error',
      code: ExceptionConstants.BadRequestCodes.VALIDATION_ERROR,
      success: false,
    });

  static UNEXPECTED = (msg?: string) =>
    new BadRequestException({
      message: msg || 'Unexpected Error',
      code: ExceptionConstants.BadRequestCodes.UNEXPECTED_ERROR,
      success: false,
    });

  static INVALID_INPUT = (msg?: string) =>
    new BadRequestException({ message: msg || 'Invalid Input', code: ExceptionConstants.BadRequestCodes.INVALID_INPUT, success: false });
}
