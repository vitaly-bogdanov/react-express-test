import type { NextFunction, Request, Response } from 'express';
import { describe, expect, jest, test } from '@jest/globals';

import { HTTP_STATUS_CODES } from '../../constants/index.js';
import { BadRequestException } from '../../exceptions/index.js';
import { httpExceptionMiddleware } from './http-exception.middleware.js';

describe('http-exception middleware', () => {
  test('returns HttpException as json', () => {
    const exception = new BadRequestException('bad input');
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    httpExceptionMiddleware(
      exception,
      {} as Request,
      res as unknown as Response,
      (() => undefined) as NextFunction,
    );

    expect(res.status).toHaveBeenCalledWith(HTTP_STATUS_CODES.BAD_REQUEST);
    expect(res.json).toHaveBeenCalledWith({
      statusCode: HTTP_STATUS_CODES.BAD_REQUEST,
      error: 'BadRequestException',
      message: 'bad input',
    });
  });

  test('returns 500 for unexpected errors', () => {
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    httpExceptionMiddleware(
      new Error('boom'),
      {} as Request,
      res as unknown as Response,
      (() => undefined) as NextFunction,
    );

    expect(res.status).toHaveBeenCalledWith(
      HTTP_STATUS_CODES.INTERNAL_SERVER_ERROR,
    );
    expect(res.json).toHaveBeenCalledWith({
      statusCode: HTTP_STATUS_CODES.INTERNAL_SERVER_ERROR,
      error: 'InternalServerErrorException',
      message: 'Internal unexpected server error',
    });
  });
});
