import { createLogger } from './common/logger/index.js';
import { config } from './config/index.js';
import { createBackgroundQueue } from './services/queue/index.js';
import { startServer, stopServer } from './server.js';

const logger = createLogger(import.meta.url);

void (async () => {
  try {
    createBackgroundQueue();
    startServer(config.port);
  } catch (error) {
    logger.error(error instanceof Error ? error.message : error);
    await _shutdown(1);
  }
})();

for (const signal of ['SIGINT', 'SIGTERM', 'SIGQUIT'] as const) {
  process.on(signal, () => {
    logger.info(`Caught signal ${signal}`);
    void _shutdown(0);
  });
}

process.on('uncaughtException', (error) => {
  logger.error(`Uncaught exception! ${error.message}`);
  void _shutdown(1);
});

/**
 * Останавливает сервер и завершает процесс с кодом выхода.
 * @private
 */
async function _shutdown(exitCode: number): Promise<void> {
  await stopServer();
  logger.shutdown(() => process.exit(exitCode));
}
