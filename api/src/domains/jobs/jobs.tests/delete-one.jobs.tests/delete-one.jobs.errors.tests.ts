import { describe, expect, test } from '@jest/globals';
import request from 'supertest';

import { app } from '../../../../app.js';
import { HTTP_STATUS_CODES } from '../../../../common/constants/index.js';
import { clear } from '../../jobs.service.js';

describe('DELETE /api/jobs/:id errors', () => {
  test('returns 400 when id is invalid', async () => {
    await clear();

    const { status, body } = await request(app).delete('/api/jobs/not-a-uuid');

    expect({ status, body }).toEqual({
      status: HTTP_STATUS_CODES.BAD_REQUEST,
      body: {
        statusCode: HTTP_STATUS_CODES.BAD_REQUEST,
        error: 'BadRequestException',
        message: expect.any(String),
      },
    });
  });

  test('returns 404 when job is missing', async () => {
    await clear();

    const { status, body } = await request(app).delete(
      '/api/jobs/55555555-5555-4555-8555-555555555555',
    );

    expect({ status, body }).toEqual({
      status: HTTP_STATUS_CODES.NOT_FOUND,
      body: {
        statusCode: HTTP_STATUS_CODES.NOT_FOUND,
        error: 'NotFoundException',
        message: "The requested entity is unavailable or doesn't exist",
      },
    });
  });
});
