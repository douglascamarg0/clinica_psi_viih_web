import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const Nav = styled.nav`
  background: ${theme.colors.white};
  padding: 16px 20px;
  box-shadow: ${theme.shadow};
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
`;

export const NavLink = styled.span`
  font-weight: 600;
  color: ${theme.colors.primary};
  cursor: pointer;
`;