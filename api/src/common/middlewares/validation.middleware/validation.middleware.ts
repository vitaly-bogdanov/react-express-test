import type { RequestHandler } from 'express';
import type { ZodError, ZodType } from 'zod';

import { BadRequestException } from '../../exceptions/index.js';
import type {
  ValidateSchemas,
  ValidationTarget,
} from './validation.middleware.types.js';

/**
 * Собирает текст ошибок Zod в одну строку.
 * @private
 */
function formatZodError(error: ZodError, source: ValidationTarget): string {
  return error.issues
    .map((issue) => {
      const path = [source, ...issue.path.map(String)].join('.');
      return `${path}: ${issue.message}`;
    })
    .join('; ');
}

/**
 * Парсит значение по схеме или бросает BadRequestException.
 * @private
 */
function parseTarget(
  value: unknown,
  schema: ZodType,
  source: ValidationTarget,
): unknown {
  const result = schema.safeParse(value);

  if (!result.success) {
    throw new BadRequestException(formatZodError(result.error, source));
  }

  return result.data;
}

/**
 * Валидирует body / params / query и подменяет их распарсенными данными.
 */
function validate(schemas: ValidateSchemas): RequestHandler {
  return (req, _res, next) => {
    if (schemas.params) {
      req.params = parseTarget(
        req.params,
        schemas.params,
        'params',
      ) as typeof req.params;
    }

    if (schemas.query) {
      req.query = parseTarget(
        req.query,
        schemas.query,
        'query',
      ) as typeof req.query;
    }

    if (schemas.body) {
      req.body = parseTarget(req.body, schemas.body, 'body');
    }

    next();
  };
}

export { validate };
