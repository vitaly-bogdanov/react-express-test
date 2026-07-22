import express from 'express';
import swaggerUi from 'swagger-ui-express';

import { corsMiddleware } from './common/middlewares/cors.middleware/index.js';
import { httpContextMiddleware } from './common/middlewares/http-context.middleware/index.js';
import { httpExceptionMiddleware } from './common/middlewares/http-exception.middleware/index.js';
import { notFoundMiddleware } from './common/middlewares/not-found.middleware/index.js';
import { trackRequestDuration } from './common/middlewares/request-duration.middleware/index.js';
import { config } from './config/index.js';
import { router } from './domains/index.js';
import { openApiDocument } from './openapi.js';

const app = express();

app.use(httpContextMiddleware);
app.use(corsMiddleware);
app.use(trackRequestDuration);

app.use(express.json());

if (config.isDev) {
  app.get('/docs.json', (_req, res) => {
    res.json(openApiDocument);
  });

  app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiDocument));
}

app.use('/api', router);

app.use(notFoundMiddleware);
app.use(httpExceptionMiddleware);

export { app };
