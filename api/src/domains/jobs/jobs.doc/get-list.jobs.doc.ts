import { HTTP_STATUS_CODES } from '../../../common/constants/index.js';
import { JOB_STATUS } from '../jobs.constants.js';

export const getListJobsDoc = {
  '/api/jobs': {
    get: {
      tags: ['Jobs'],
      summary: 'Список заданий со статистикой URL',
      description:
        'Возвращает задания с id, createdAt, статусом и статистикой URL по всем статусам.',
      responses: {
        [HTTP_STATUS_CODES.OK]: {
          description: 'Список заданий',
          content: {
            'application/json': {
              schema: {
                type: 'array',
                items: {
                  type: 'object',
                  required: [
                    'id',
                    'createdAt',
                    'status',
                    'urlsCount',
                    'pendingCount',
                    'inProgressCount',
                    'successCount',
                    'errorCount',
                    'cancelledCount',
                  ],
                  properties: {
                    id: { type: 'string', format: 'uuid' },
                    createdAt: { type: 'string', format: 'date-time' },
                    status: {
                      type: 'string',
                      enum: Object.values(JOB_STATUS),
                    },
                    urlsCount: { type: 'integer' },
                    pendingCount: { type: 'integer' },
                    inProgressCount: { type: 'integer' },
                    successCount: { type: 'integer' },
                    errorCount: { type: 'integer' },
                    cancelledCount: { type: 'integer' },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
};
