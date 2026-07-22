import {
  ApiError,
  type ApiErrorBody,
  type RequestOptions,
} from './http.client.types'

/**
 * Выполняет HTTP-запрос и возвращает JSON.
 * При ошибке ответа бросает ApiError.
 */
async function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = 'GET', body, signal } = options

  const response = await fetch(path, {
    method,
    signal,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })

  const text = await response.text()
  const data = text ? (JSON.parse(text) as unknown) : undefined

  if (!response.ok) {
    const errorBody = data as ApiErrorBody | undefined
    throw new ApiError(
      errorBody ?? {
        statusCode: response.status,
        error: 'Error',
        message: response.statusText || 'Request failed',
      },
    )
  }

  return data as T
}

export { request }
