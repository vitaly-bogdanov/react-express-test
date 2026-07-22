import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html,
  body,
  #root {
    min-height: 100%;
  }

  body {
    margin: 0;
    font-family: "IBM Plex Sans", "Segoe UI", sans-serif;
    color: #1a2332;
    background: #f4f6f8;
    line-height: 1.5;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button,
  textarea,
  input {
    font: inherit;
  }
`
