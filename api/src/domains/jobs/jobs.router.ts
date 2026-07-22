import { Router } from 'express';

import {
  createOneHandler,
  deleteOneHandler,
  getListHandler,
  getOneHandler,
} from './jobs.handlers/index.js';
import {
  createOneValidator,
  deleteOneValidator,
  getOneValidator,
} from './jobs.validator.js';

const jobsRouter = Router()
  .post('/', ...createOneValidator, createOneHandler)
  .get('/', getListHandler)
  .get('/:id', ...getOneValidator, getOneHandler)
  .delete('/:id', ...deleteOneValidator, deleteOneHandler);

export default jobsRouter;
