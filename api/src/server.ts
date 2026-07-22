import http from 'node:http';

import { app } from './app.js';
import { createLogger } from './common/logger/index.js';

const logger = createLogger(import.meta.url);

let server: http.Server | undefined;

/**
 * Запускает HTTP-сервер на указанном порту.
 */
function startServer(port: number): void {
  server = http.createServer(app);

  server.listen(port, () => {
    logger.info(`App has been started on port ${port}...`);
  });
}

/**
 * Останавливает HTTP-сервер, если он запущен.
 */
async function stopServer(): Promise<void> {
  if (!server) {
    return;
  }

  await new Promise<void>((resolve, reject) => {
    server?.close((error) => {
      if (error) {
        reject(error);
        return;
      }

      server = undefined;
      logger.info('App has been stopped');
      resolve();
    });
  });
}

export { startServer, stopServer };
