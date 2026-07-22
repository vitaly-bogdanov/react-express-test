import { Outlet } from 'react-router-dom'

import { ROUTES } from '../../routes'
import {
  Brand,
  Footer,
  FooterInner,
  Header,
  HeaderInner,
  Main,
  Nav,
  NavItem,
  Shell,
} from './main.components'

/**
 * Общий layout: шапка с навигацией, контент и футер.
 */
export function MainLayout() {
  return (
    <Shell>
      <Header>
        <HeaderInner>
          <Brand>URL Checker</Brand>
          <Nav aria-label="Основная навигация">
            <NavItem to={ROUTES.HOME} end>
              Создать
            </NavItem>
            <NavItem to={ROUTES.JOBS}>Задания</NavItem>
          </Nav>
        </HeaderInner>
      </Header>

      <Main>
        <Outlet />
      </Main>

      <Footer>
        <FooterInner>Асинхронная проверка URL</FooterInner>
      </Footer>
    </Shell>
  )
}
