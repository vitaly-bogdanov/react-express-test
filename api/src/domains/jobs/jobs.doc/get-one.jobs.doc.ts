import { HTTP_STATUS_CODES } from '../../../common/constants/index.js';
import { JOB_STATUS, URL_STATUS } from '../jobs.constants.js';

export const getOneJobsDoc = {
  '/api/jobs/{id}': {
    get: {
      tags: ['Jobs'],
      summary: 'Детали задания по каждому URL',
      description:
        'Возвращает статус, HTTP-код, ошибку и тайминги по каждому URL.',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          schema: { type: 'string', format: 'uuid' },
        },
      ],
      responses: {
        [HTTP_STATUS_CODES.OK]: {
          description: 'Детали задания',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['id', 'createdAt', 'status', 'urls'],
                properties: {
                  id: { type: 'string', format: 'uuid' },
                  createdAt: { type: 'string', format: 'date-time' },
                  status: {
                    type: 'string',
                    enum: Object.values(JOB_STATUS),
                  },
                  urls: {
                    type: 'array',
                    items: {
                      type: 'object',
                      required: ['url', 'status'],
                      properties: {
                        url: { type: 'string', format: 'uri' },
                        status: {
                          type: 'string',
                          enum: Object.values(URL_STATUS),
                        },
                        httpStatus: { type: 'integer' },
                        error: { type: 'string' },
                        startedAt: { type: 'string', format: 'date-time' },
                        finishedAt: { type: 'string', format: 'date-time' },
                        durationMs: { type: 'integer' },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        [HTTP_STATUS_CODES.BAD_REQUEST]: {
          description: 'Некорректный id задания',
        },
        [HTTP_STATUS_CODES.NOT_FOUND]: {
          description: 'Задание не найдено',
        },
      },
    },
  },
};
