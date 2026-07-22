import { docs } from './domains/index.js';

export const openApiDocument = {
  openapi: '3.1.0',
  info: {
    title: 'React Express API',
    version: '1.0.0',
    description: 'Документация API Express-сервера.',
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Локальный сервер разработки',
    },
  ],
  tags: [
    {
      name: 'Jobs',
      description: 'Асинхронные задания проверки URL',
    },
  ],
  paths: {
    ...docs,
  },
  components: {
    schemas: {},
  },
};
