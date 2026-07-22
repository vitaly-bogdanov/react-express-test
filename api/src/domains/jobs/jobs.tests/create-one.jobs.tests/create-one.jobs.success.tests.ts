import { beforeEach, describe, expect, test } from '@jest/globals';
import request from 'supertest';

import { app } from '../../../../app.js';
import { HTTP_STATUS_CODES } from '../../../../common/constants/index.js';
import { cancelJob, clear, findJob } from '../../jobs.service.js';

describe('POST /api/jobs success', () => {
  beforeEach(async () => {
    await clear();
  });

  test('creates a job and returns jobId', async () => {
    const { status, body } = await request(app)
      .post('/api/jobs')
      .send({
        urls: ['https://example.com'],
      });

    expect(status).toBe(HTTP_STATUS_CODES.CREATED);
    expect(body).toEqual({
      jobId: expect.any(String),
    });

    const job = await findJob(body.jobId);
    if (job) {
      await cancelJob(job);
    }
  });
});
