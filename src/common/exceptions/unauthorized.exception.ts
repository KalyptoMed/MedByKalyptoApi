import { ApiProperty } from '@nestjs/swagger';
import { HttpException, HttpStatus } from '@nestjs/common';
import { ExceptionConstants } from './exceptions.constants';
import { IException, IHttpUnauthorizedExceptionResponse } from './exceptions.interface';

export class UnauthorizedException extends HttpException {
  @ApiProperty({ enum: ExceptionConstants.UnauthorizedCodes })
  code: number;

  @ApiProperty()
  message: string;

  @ApiProperty()
  description: string;

  constructor(exception: IException) {
    super(exception.message, HttpStatus.UNAUTHORIZED, { description: exception.description });
    this.message = exception.message;
    this.description = exception.description || 'Unauthorized Exception';
    this.code = exception.code || ExceptionConstants.UnauthorizedCodes.UNAUTHORIZED_ACCESS;
  }

  generateHttpResponseBody = (message?: string): IHttpUnauthorizedExceptionResponse => ({
    code: this.code,
    message: message || this.message,
    success: false,
  });

  static TOKEN_EXPIRED_ERROR = (msg?: string) =>
    new UnauthorizedException({
      message: msg || 'The authentication token provided has expired.',
      code: ExceptionConstants.UnauthorizedCodes.TOKEN_EXPIRED_ERROR,
      success: false,
    });

  static JSON_WEB_TOKEN_ERROR = (msg?: string) =>
    new UnauthorizedException({
      message: msg || 'Invalid token specified.',
      code: ExceptionConstants.UnauthorizedCodes.JSON_WEB_TOKEN_ERROR,
      success: false,
    });

  static UNAUTHORIZED_ACCESS = (description?: string) =>
    new UnauthorizedException({ message: description || 'Unauthorized access to the requested resource.', description, success: false });

  static RESOURCE_NOT_FOUND = (msg?: string) =>
    new UnauthorizedException({
      message: msg || 'Resource Not Found',
      code: ExceptionConstants.UnauthorizedCodes.RESOURCE_NOT_FOUND,
      success: false,
    });

  static USER_NOT_VERIFIED = (msg?: string) =>
    new UnauthorizedException({
      message: msg || 'User not verified. Please complete verification process before attempting this action.',
      code: ExceptionConstants.UnauthorizedCodes.USER_NOT_VERIFIED,
      success: false,
    });

  static UNEXPECTED_ERROR = (_error: any) =>
    new UnauthorizedException({
      message: 'An unexpected error occurred while processing the request. Please try again later.',
      code: ExceptionConstants.UnauthorizedCodes.UNEXPECTED_ERROR,
      success: false,
    });

  static REQUIRED_RE_AUTHENTICATION = (msg?: string) =>
    new UnauthorizedException({
      message: msg || 'Your previous login session has been terminated. Please log in again.',
      code: ExceptionConstants.UnauthorizedCodes.REQUIRED_RE_AUTHENTICATION,
      success: false,
    });

  static INVALID_RESET_PASSWORD_TOKEN = (msg?: string) =>
    new UnauthorizedException({
      message: msg || 'The reset password token provided is invalid.',
      code: ExceptionConstants.UnauthorizedCodes.INVALID_RESET_PASSWORD_TOKEN,
      success: false,
    });
}
