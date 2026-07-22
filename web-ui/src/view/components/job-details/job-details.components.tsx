import styled from 'styled-components'

import { Button, Card, ErrorText, MutedText } from '../ui'
import type { UrlRowProps } from './job-details.types'

export { Button, Card, ErrorText, MutedText }

export const Header = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1rem;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
`

export const TitleBlock = styled.div`
  display: grid;
  gap: 0.35rem;
`

export const Id = styled.code`
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 0.9rem;
`

export const Progress = styled.p`
  margin: 0;
  font-weight: 600;
`

export const UrlList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`

const Row = styled.li`
  display: grid;
  gap: 0.25rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid #d7dee5;

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  &:first-child {
    padding-top: 0;
  }
`

const Url = styled.code`
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 0.86rem;
  word-break: break-all;
`

const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  color: #5c6b7a;
  font-size: 0.9rem;
`

const Error = styled.span`
  color: #c62828;
`

/**
 * Строка одного URL: статус, HTTP-код и ошибка.
 */
export function UrlRow({ item }: UrlRowProps) {
  return (
    <Row>
      <Url>{item.url}</Url>
      <Meta>
        <span>status: {item.status}</span>
        {item.httpStatus !== undefined && <span>HTTP {item.httpStatus}</span>}
        {item.durationMs !== undefined && <span>{item.durationMs} ms</span>}
        {item.error && <Error>{item.error}</Error>}
      </Meta>
    </Row>
  )
}
