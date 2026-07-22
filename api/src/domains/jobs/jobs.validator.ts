import { z } from 'zod';

import { validate } from '../../common/middlewares/validation.middleware/index.js';

const createJobBodySchema = z.object({
  urls: z
    .array(z.string().trim().url())
    .min(1, 'urls must contain at least one item'),
});

const jobParamsSchema = z.object({
  id: z.string().uuid(),
});

/**
 * POST /api/jobs
 * Валидация тела запроса.
 */
export const createOneValidator = [validate({ body: createJobBodySchema })];

/**
 * GET /api/jobs/:id
 * Валидация параметра id.
 */
export const getOneValidator = [validate({ params: jobParamsSchema })];

/**
 * DELETE /api/jobs/:id
 * Валидация параметра id.
 */
export const deleteOneValidator = [validate({ params: jobParamsSchema })];
