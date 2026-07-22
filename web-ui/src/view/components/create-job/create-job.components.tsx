import styled from 'styled-components'

import { Button, Card, ErrorText } from '../ui'

export { Button, Card, ErrorText }

export const Form = styled.form`
  display: grid;
  gap: 1rem;
`

export const Label = styled.label`
  display: grid;
  gap: 0.45rem;
  font-weight: 600;
`

export const TextArea = styled.textarea`
  width: 100%;
  min-height: 180px;
  resize: vertical;
  border: 1px solid #d7dee5;
  border-radius: 6px;
  padding: 0.75rem 0.85rem;
  background: #ffffff;
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 0.92rem;
  line-height: 1.45;

  &:focus {
    outline: 2px solid #1f6feb;
    outline-offset: 1px;
  }
`

export const Hint = styled.span`
  font-weight: 400;
  color: #5c6b7a;
  font-size: 0.9rem;
`
