import { basename, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

import log4js from 'log4js';

import { config } from '../../config/index.js';
import { httpContext } from '../middlewares/http-context.middleware/index.js';
import { CONSOLE_LOG_PATTERN, FILE_LOG_PATTERN } from './logger.constants.js';
import type { Logger, LoggerParams } from './logger.types.js';

configureLog4js();

const combinedLogger = log4js.getLogger('combined');
const errorLogger = log4js.getLogger('error');
const contextStack: string[] = [];

/**
 * Создаёт логгер модуля по import.meta.url.
 */
function createLogger(metaUrl: string): Logger {
  const moduleName = resolveModuleName(metaUrl);

  return {
    params: { module: moduleName },
    init(context) {
      this.params.context = context;
      contextStack.push(context);
      combinedLogger.info(formatMessage(this.params, 'started'));
    },
    info(message) {
      combinedLogger.info(formatMessage(this.params, message));
    },
    warn(message) {
      combinedLogger.warn(formatMessage(this.params, message));
    },
    error(message) {
      const text = formatMessage(this.params, message);
      combinedLogger.error(text);
      errorLogger.error(text);
    },
    debug(message) {
      if (!config.log.debug) {
        return;
      }

      combinedLogger.debug(formatMessage(this.params, message));
    },
    success() {
      this.params.context = contextStack.pop();
      combinedLogger.info(formatMessage(this.params, 'succeed'));
    },
    shutdown(callback) {
      log4js.shutdown(callback);
    },
  };
}

/**
 * Берёт короткое имя модуля из пути файла.
 * @private
 */
function resolveModuleName(metaUrl: string): string {
  const filePath = fileURLToPath(metaUrl);
  const parts = filePath.split(sep);
  const fileName = parts[parts.length - 1] ?? filePath;

  if (fileName === 'index.js' || fileName === 'index.ts') {
    return parts[parts.length - 2] ?? fileName;
  }

  return basename(fileName).replace(/\.(js|ts)$/, '');
}

/**
 * Собирает строку лога из модуля, HTTP-контекста и сообщения.
 * @private
 */
function formatMessage(params: LoggerParams, message?: unknown): string {
  const parts: string[] = [];

  if (params.module) {
    parts.push(`[${params.module}]`);
  }

  const reqMethod = httpContext.get<string>('reqMethod');
  const reqPath = httpContext.get<string>('reqPath');

  if (reqMethod) {
    parts.push(reqMethod);
  }

  if (reqPath) {
    parts.push(reqPath);
  }

  if (params.context) {
    parts.push(params.context);
  }

  if (message instanceof Error) {
    parts.push(
      config.log.debug
        ? `${message.message} ${message.stack}`
        : message.message,
    );
  } else if (message !== undefined) {
    parts.push(String(message));
  }

  return parts.join(' ');
}

/**
 * Настраивает appenders и categories log4js.
 * @private
 */
function configureLog4js(): void {
  const tokens = {
    uid: () => httpContext.get<string>('userIdShort') ?? '-',
    rid: () => httpContext.get<string>('requestIdShort') ?? '-',
  };

  const fileLayout = {
    type: 'pattern' as const,
    pattern: FILE_LOG_PATTERN,
    tokens,
  };

  const appenders: Record<string, log4js.Appender> = {
    error: {
      type: 'file',
      filename: config.log.errorlog,
      layout: fileLayout,
    },
    combined: {
      type: 'file',
      filename: config.log.combined,
      layout: fileLayout,
    },
  };

  if (config.log.console) {
    appenders.console = {
      type: 'console',
      layout: {
        type: 'pattern',
        pattern: CONSOLE_LOG_PATTERN,
        tokens,
      },
    };
  }

  const combinedAppenders = config.log.console
    ? ['combined', 'console']
    : ['combined'];

  log4js.configure({
    appenders,
    categories: {
      error: { appenders: ['error'], level: 'ERROR' },
      combined: { appenders: combinedAppenders, level: 'ALL' },
      default: { appenders: Object.keys(appenders), level: 'ALL' },
    },
    disableClustering: true,
  });
}

export { createLogger };
