import { HTTP_STATUS_CODES } from './http-status-codes.js';

export type HttpStatusCode =
  (typeof HTTP_STATUS_CODES)[keyof typeof HTTP_STATUS_CODES];
