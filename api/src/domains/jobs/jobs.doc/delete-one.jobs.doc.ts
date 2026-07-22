import { HTTP_STATUS_CODES } from '../../../common/constants/index.js';

export const deleteOneJobsDoc = {
  '/api/jobs/{id}': {
    delete: {
      tags: ['Jobs'],
      summary: 'Отменить задание',
      description:
        'Помечает задание как cancelled и останавливает незавершённые URL (запись остаётся в памяти).',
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
          description: 'Задание отменено',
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
