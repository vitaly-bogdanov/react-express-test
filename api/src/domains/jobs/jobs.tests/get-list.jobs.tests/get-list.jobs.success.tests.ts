import { beforeEach, describe, expect, test } from '@jest/globals';
import request from 'supertest';

import { app } from '../../../../app.js';
import { HTTP_STATUS_CODES } from '../../../../common/constants/index.js';
import { JOB_STATUS, URL_STATUS } from '../../jobs.constants.js';
import { clear, saveJob } from '../../jobs.service.js';
import type { Job } from '../../jobs.types.js';

describe('GET /api/jobs success', () => {
  beforeEach(async () => {
    await clear();
  });

  test('returns an empty list when there are no jobs', async () => {
    const { status, body } = await request(app).get('/api/jobs');

    expect({ status, body }).toEqual({
      status: HTTP_STATUS_CODES.OK,
      body: [],
    });
  });

  test('returns jobs with url stats', async () => {
    const job: Job = {
      id: '11111111-1111-4111-8111-111111111111',
      createdAt: '2026-07-21T00:00:00.000Z',
      status: JOB_STATUS.COMPLETED,
      urls: [
        { url: 'https://example.com', status: URL_STATUS.SUCCESS },
        { url: 'https://example.org', status: URL_STATUS.ERROR },
        { url: 'https://example.net', status: URL_STATUS.CANCELLED },
      ],
    };

    await saveJob(job);

    const { status, body } = await request(app).get('/api/jobs');

    expect({ status, body }).toEqual({
      status: HTTP_STATUS_CODES.OK,
      body: [
        {
          id: job.id,
          createdAt: job.createdAt,
          status: JOB_STATUS.COMPLETED,
          urlsCount: 3,
          pendingCount: 0,
          inProgressCount: 0,
          successCount: 1,
          errorCount: 1,
          cancelledCount: 1,
        },
      ],
    });
  });
});
