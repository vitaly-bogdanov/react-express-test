import type { ZodType } from 'zod';

export type ValidationTarget = 'body' | 'params' | 'query';

export type ValidateSchemas = {
  body?: ZodType;
  params?: ZodType;
  query?: ZodType;
};
