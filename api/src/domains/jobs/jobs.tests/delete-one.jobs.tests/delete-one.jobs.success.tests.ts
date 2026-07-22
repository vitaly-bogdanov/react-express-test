import { beforeEach, describe, expect, test } from '@jest/globals';
import request from 'supertest';

import { app } from '../../../../app.js';
import { HTTP_STATUS_CODES } from '../../../../common/constants/index.js';
import { JOB_STATUS, URL_STATUS } from '../../jobs.constants.js';
import { clear, findJob, saveJob } from '../../jobs.service.js';
import type { Job } from '../../jobs.types.js';

describe('DELETE /api/jobs/:id success', () => {
  beforeEach(async () => {
    await clear();
  });

  test('cancels a job and unfinished urls', async () => {
    const job: Job = {
      id: '44444444-4444-4444-8444-444444444444',
      createdAt: '2026-07-21T00:00:00.000Z',
      status: JOB_STATUS.IN_PROGRESS,
      urls: [
        { url: 'https://example.com', status: URL_STATUS.SUCCESS },
        { url: 'https://example.org', status: URL_STATUS.PENDING },
      ],
    };

    await saveJob(job);

    const { status, body } = await request(app).delete(`/api/jobs/${job.id}`);

    expect({ status, body }).toEqual({
      status: HTTP_STATUS_CODES.OK,
      body: {},
    });

    expect(await findJob(job.id)).toEqual({
      ...job,
      status: JOB_STATUS.CANCELLED,
      urls: [
        job.urls[0],
        {
          url: 'https://example.org',
          status: URL_STATUS.CANCELLED,
          finishedAt: expect.any(String),
        },
      ],
    });
  });
});
