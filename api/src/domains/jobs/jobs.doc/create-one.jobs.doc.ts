import { HTTP_STATUS_CODES } from '../../../common/constants/index.js';

export const createOneJobsDoc = {
  '/api/jobs': {
    post: {
      tags: ['Jobs'],
      summary: 'Создать задание на проверку URL',
      description:
        'Создаёт задание со статусом pending и запускает асинхронную проверку URL.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['urls'],
              properties: {
                urls: {
                  type: 'array',
                  minItems: 1,
                  items: {
                    type: 'string',
                    format: 'uri',
                  },
                },
              },
            },
            examples: {
              default: {
                value: {
                  urls: [
                    'https://example.com',
                    'https://httpbin.org/status/200',
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        [HTTP_STATUS_CODES.CREATED]: {
          description: 'Задание создано',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['jobId'],
                properties: {
                  jobId: {
                    type: 'string',
                    format: 'uuid',
                  },
                },
              },
            },
          },
        },
        [HTTP_STATUS_CODES.BAD_REQUEST]: {
          description: 'Некорректное тело запроса',
        },
      },
    },
  },
};
