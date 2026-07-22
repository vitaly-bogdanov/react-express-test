import styled from 'styled-components'

import { Card, ErrorText, MutedText } from '../ui'
import type { ItemButtonProps } from './jobs-list.types'

export { Card, ErrorText, MutedText }

export const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.65rem;
`

export const ItemButton = styled.button<ItemButtonProps>`
  width: 100%;
  text-align: left;
  border: 1px solid ${({ $active }) => ($active ? '#1f6feb' : '#d7dee5')};
  border-radius: 6px;
  background: ${({ $active }) =>
    $active ? 'rgba(31, 111, 235, 0.06)' : '#ffffff'};
  padding: 0.85rem 1rem;
  cursor: pointer;
  display: grid;
  gap: 0.35rem;

  &:hover {
    border-color: #1f6feb;
  }
`

export const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  justify-content: space-between;
  align-items: baseline;
`

export const Id = styled.code`
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 0.85rem;
`

export const Meta = styled.span`
  color: #5c6b7a;
  font-size: 0.9rem;
`

export const Status = styled.strong`
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 0.78rem;
`
