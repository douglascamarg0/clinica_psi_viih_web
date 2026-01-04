import { createGlobalStyle } from 'styled-components';
import { theme } from './theme';

export const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: ${theme.fonts.body}; background: ${theme.colors.background}; color: ${theme.colors.text}; line-height: 1.6; }
  button, input, textarea { font-family: inherit; }
  a { text-decoration: none; color: inherit; }
`;