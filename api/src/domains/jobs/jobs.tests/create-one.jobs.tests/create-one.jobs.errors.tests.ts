import { beforeEach, describe, expect, test } from '@jest/globals';
import request from 'supertest';

import { app } from '../../../../app.js';
import { HTTP_STATUS_CODES } from '../../../../common/constants/index.js';
import { clear } from '../../jobs.service.js';

describe('POST /api/jobs errors', () => {
  beforeEach(async () => {
    await clear();
  });

  test('returns 400 when urls is missing', async () => {
    const { status, body } = await request(app).post('/api/jobs').send({});

    expect({ status, body }).toEqual({
      status: HTTP_STATUS_CODES.BAD_REQUEST,
      body: {
        statusCode: HTTP_STATUS_CODES.BAD_REQUEST,
        error: 'BadRequestException',
        message: expect.any(String),
      },
    });
  });

  test('returns 400 when urls is empty', async () => {
    const { status, body } = await request(app)
      .post('/api/jobs')
      .send({ urls: [] });

    expect({ status, body }).toEqual({
      status: HTTP_STATUS_CODES.BAD_REQUEST,
      body: {
        statusCode: HTTP_STATUS_CODES.BAD_REQUEST,
        error: 'BadRequestException',
        message: expect.any(String),
      },
    });
  });

  test('returns 400 when url is invalid', async () => {
    const { status, body } = await request(app)
      .post('/api/jobs')
      .send({ urls: ['not-a-url'] });

    expect({ status, body }).toEqual({
      status: HTTP_STATUS_CODES.BAD_REQUEST,
      body: {
        statusCode: HTTP_STATUS_CODES.BAD_REQUEST,
        error: 'BadRequestException',
        message: expect.any(String),
      },
    });
  });
});
