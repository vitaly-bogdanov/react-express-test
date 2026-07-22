import { describe, expect, test } from '@jest/globals';
import request from 'supertest';

import { app } from '../../../app.js';
import { HTTP_STATUS_CODES } from '../../constants/index.js';

describe('not-found middleware', () => {
  test('returns 404 for unknown route', async () => {
    const { status, body } = await request(app).get('/api/unknown-route');

    expect({ status, body }).toEqual({
      status: HTTP_STATUS_CODES.NOT_FOUND,
      body: {
        statusCode: HTTP_STATUS_CODES.NOT_FOUND,
        error: 'NotFoundException',
        message: 'Not Found',
      },
    });
  });

  test('returns 404 for unknown method on existing path prefix', async () => {
    const { status, body } = await request(app).put('/api/jobs');

    expect({ status, body }).toEqual({
      status: HTTP_STATUS_CODES.NOT_FOUND,
      body: {
        statusCode: HTTP_STATUS_CODES.NOT_FOUND,
        error: 'NotFoundException',
        message: 'Not Found',
      },
    });
  });
});
