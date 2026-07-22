import styled from 'styled-components'

import { BUTTON_VARIANT } from './ui.constants'
import type { ButtonVariant } from './ui.types'

export const Button = styled.button<{ $variant?: ButtonVariant }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  border: 1px solid transparent;
  border-radius: 6px;
  padding: 0.55rem 1rem;
  cursor: pointer;
  font-weight: 600;
  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    opacity 0.15s ease;

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  ${({ $variant = BUTTON_VARIANT.PRIMARY }) => {
    if ($variant === BUTTON_VARIANT.DANGER) {
      return `
        background: #c62828;
        color: #fff;

        &:hover:not(:disabled) {
          background: #a31f1f;
        }
      `
    }

    return `
      background: #1f6feb;
      color: #fff;

      &:hover:not(:disabled) {
        background: #1858c2;
      }
    `
  }}
`

export const Page = styled.section`
  display: grid;
  gap: 1.25rem;
`

export const PageTitle = styled.h1`
  margin: 0;
  font-size: 1.6rem;
  letter-spacing: -0.02em;
`

export const PageLead = styled.p`
  margin: 0;
  color: #5c6b7a;
`

export const Card = styled.div`
  background: #ffffff;
  border: 1px solid #d7dee5;
  border-radius: 10px;
  box-shadow:
    0 1px 2px rgba(16, 24, 40, 0.06),
    0 4px 12px rgba(16, 24, 40, 0.04);
  padding: 1.25rem;
`

export const ErrorText = styled.p`
  margin: 0;
  color: #c62828;
  font-size: 0.95rem;
`

export const MutedText = styled.p`
  margin: 0;
  color: #5c6b7a;
`
