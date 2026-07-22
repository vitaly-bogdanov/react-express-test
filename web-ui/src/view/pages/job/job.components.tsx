import { Link } from 'react-router-dom'
import styled from 'styled-components'

export const BackLink = styled(Link)`
  color: #1f6feb;
  font-weight: 600;
  width: fit-content;

  &:hover {
    text-decoration: underline;
  }
`
