import { AsyncLocalStorage } from 'node:async_hooks';
import { randomUUID } from 'node:crypto';

import type { RequestHandler } from 'express';

const asyncLocalStorage = new AsyncLocalStorage<Map<string, unknown>>();

/**
 * Читает значение из HTTP-контекста текущего запроса.
 */
function get<T = unknown>(key: string): T | undefined {
  return asyncLocalStorage.getStore()?.get(key) as T | undefined;
}

/**
 * Пишет значение в HTTP-контекст текущего запроса.
 */
function set<T>(key: string, value: T): T | undefined {
  const store = asyncLocalStorage.getStore();

  if (!store) {
    return undefined;
  }

  store.set(key, value);
  return value;
}

/**
 * Открывает AsyncLocalStorage и кладёт requestId / method / path.
 */
const httpContextMiddleware: RequestHandler = (req, _res, next) => {
  asyncLocalStorage.run(new Map(), () => {
    const requestId = randomUUID();

    set('requestId', requestId);
    set('requestIdShort', requestId.slice(0, 4));
    set('reqMethod', req.method);
    set('reqPath', req.url);
    req.requestId = requestId;

    next();
  });
};

const httpContext = {
  get,
  set,
};

export { httpContext, httpContextMiddleware };
