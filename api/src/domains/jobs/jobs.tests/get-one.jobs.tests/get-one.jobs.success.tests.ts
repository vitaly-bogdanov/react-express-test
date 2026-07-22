import { beforeEach, describe, expect, test } from '@jest/globals';
import request from 'supertest';

import { app } from '../../../../app.js';
import { HTTP_STATUS_CODES } from '../../../../common/constants/index.js';
import { JOB_STATUS, URL_STATUS } from '../../jobs.constants.js';
import { clear, saveJob } from '../../jobs.service.js';
import type { Job } from '../../jobs.types.js';

describe('GET /api/jobs/:id success', () => {
  beforeEach(async () => {
    await clear();
  });

  test('returns job details', async () => {
    const job: Job = {
      id: '22222222-2222-4222-8222-222222222222',
      createdAt: '2026-07-21T00:00:00.000Z',
      status: JOB_STATUS.COMPLETED,
      urls: [
        {
          url: 'https://example.com',
          status: URL_STATUS.SUCCESS,
          httpStatus: 200,
          startedAt: '2026-07-21T00:00:01.000Z',
          finishedAt: '2026-07-21T00:00:02.000Z',
          durationMs: 1000,
        },
      ],
    };

    await saveJob(job);

    const { status, body } = await request(app).get(`/api/jobs/${job.id}`);

    expect({ status, body }).toEqual({
      status: HTTP_STATUS_CODES.OK,
      body: job,
    });
  });
});
