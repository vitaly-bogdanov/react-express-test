import { HTTP_STATUS_CODES, type HttpStatusCode } from '../constants/index.js';

export abstract class HttpException extends Error {
  readonly statusCode: HttpStatusCode;

  constructor(statusCode: HttpStatusCode, message: string) {
    super(message);
    this.name = new.target.name;
    this.statusCode = statusCode;
  }
}

export class BadRequestException extends HttpException {
  constructor(message = 'Malformed request syntax') {
    super(HTTP_STATUS_CODES.BAD_REQUEST, message);
  }
}

export class UnauthorizedException extends HttpException {
  constructor(message = 'Unauthorized request') {
    super(HTTP_STATUS_CODES.UNAUTHORIZED, message);
  }
}

export class ForbiddenException extends HttpException {
  constructor(message = 'Not enough permission to access this resource') {
    super(HTTP_STATUS_CODES.FORBIDDEN, message);
  }
}

export class NotFoundException extends HttpException {
  constructor(
    message = "The requested entity is unavailable or doesn't exist",
  ) {
    super(HTTP_STATUS_CODES.NOT_FOUND, message);
  }
}

export class ConflictException extends HttpException {
  constructor(
    message = 'The request could not be processed because of conflict in the current state',
  ) {
    super(HTTP_STATUS_CODES.CONFLICT, message);
  }
}

export class UnprocessableEntityException extends HttpException {
  constructor(message = 'Illegal request params values') {
    super(HTTP_STATUS_CODES.UNPROCESSABLE_ENTITY, message);
  }
}

export class InternalServerErrorException extends HttpException {
  constructor(message = 'Internal unexpected server error') {
    super(HTTP_STATUS_CODES.INTERNAL_SERVER_ERROR, message);
  }
}
