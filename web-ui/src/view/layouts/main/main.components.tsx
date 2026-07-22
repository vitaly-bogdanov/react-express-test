import { NavLink } from 'react-router-dom'
import styled from 'styled-components'

export const Shell = styled.div`
  min-height: 100vh;
  display: grid;
  grid-template-rows: auto 1fr auto;
`

export const Header = styled.header`
  background: #0f1b2d;
  color: #e8eef5;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
`

export const HeaderInner = styled.div`
  max-width: 960px;
  margin: 0 auto;
  padding: 0.9rem 1.25rem;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
`

export const Brand = styled.span`
  font-weight: 700;
  letter-spacing: -0.02em;
`

export const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`

export const NavItem = styled(NavLink)`
  padding: 0.4rem 0.75rem;
  border-radius: 6px;
  color: #e8eef5;
  opacity: 0.82;
  font-weight: 600;
  font-size: 0.95rem;

  &:hover {
    opacity: 1;
    background: rgba(255, 255, 255, 0.08);
  }

  &.active {
    opacity: 1;
    background: rgba(255, 255, 255, 0.14);
  }
`

export const Main = styled.main`
  max-width: 960px;
  width: 100%;
  margin: 0 auto;
  padding: 1.75rem 1.25rem 2.5rem;
`

export const Footer = styled.footer`
  background: #0f1b2d;
  color: #e8eef5;
  opacity: 0.92;
`

export const FooterInner = styled.div`
  max-width: 960px;
  margin: 0 auto;
  padding: 1rem 1.25rem;
  font-size: 0.9rem;
  color: rgba(232, 238, 245, 0.75);
`
