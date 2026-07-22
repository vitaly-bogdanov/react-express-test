import { HTTP_METHOD } from './http.constants'

export type HttpMethod = (typeof HTTP_METHOD)[keyof typeof HTTP_METHOD]

export type RequestOptions = {
  method?: HttpMethod
  body?: unknown
  signal?: AbortSignal
}

export type ApiErrorBody = {
  statusCode: number
  error: string
  message: string
}

/**
 * Ошибка ответа API в формате { statusCode, error, message }.
 */
export class ApiError extends Error {
  readonly statusCode: number
  readonly error: string

  constructor(body: ApiErrorBody) {
    super(body.message)
    this.name = 'ApiError'
    this.statusCode = body.statusCode
    this.error = body.error
  }
}
