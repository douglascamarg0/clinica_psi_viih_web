import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const Nav = styled.nav`
  background: ${(props) => props.theme.colors.background};
  padding: 16px 20px;
  box-shadow: ${(props) => props.theme.shadow};
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 9999;
  width: 100%;
  max-width: 100vw;
  box-sizing: border-box;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  transition: background 0.2s ease-in, border-color 0.2s ease-in;

  @media (max-width: 768px) {
    padding: 12px 16px;
    gap: 8px;
  }
`;

export const NavLink = styled.span`
  font-weight: 600;
  color: ${(props) => props.theme.colors.primary};
  cursor: pointer;
  font-size: 1.1rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
  transition: color 0.2s ease-in;

  @media (max-width: 768px) {
    display: none; /* Hide clinic name on mobile - show only logo */
  }
`;

export const BrandContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  transition: opacity 0.2s ease;
  flex-shrink: 1;
  min-width: 0;
  overflow: hidden;

  &:hover {
    opacity: 0.85;
  }

  @media (max-width: 768px) {
    gap: 8px;
  }
`;

export const Logo = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid ${theme.colors.primary};

  @media (max-width: 768px) {
    width: 36px;
    height: 36px;
  }
`;


export const DropdownContainer = styled.div`
  position: relative;
  display: inline-block;
`;

export const DropdownMenu = styled.div<{ $isOpen: boolean }>`
  display: ${(props) => (props.$isOpen ? "block" : "none")};
  position: absolute;
  right: 0;
  top: 100%;
  margin-top: 8px;
  background-color: ${(props) => props.theme.colors.background};
  min-width: 180px;
  box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  overflow: hidden;
  z-index: 10000;
  border: 1px solid ${(props) => props.theme.colors.border};
  transition: background 0.2s ease-in, border-color 0.2s ease-in;
`;

export const DropdownItem = styled.div`
  color: ${(props) => props.theme.colors.text};
  padding: 12px 16px;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background 0.2s, color 0.2s;

  &:hover {
    background-color: ${(props) => props.theme.colors.light};
    color: ${(props) => props.theme.colors.primary};
  }

  svg {
    color: ${(props) => props.theme.colors.gray};
    transition: color 0.2s;
  }

  &:hover svg {
    color: ${(props) => props.theme.colors.primary};
  }

  &.logout {
    border-top: 1px solid ${(props) => props.theme.colors.border};
    color: #d32f2f;
    
    &:hover {
      background-color: rgba(211, 47, 47, 0.1);
    }
    
    svg {
      color: #d32f2f;
    }
  }
`;

export const DesktopOnly = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
  @media (max-width: 768px) {
    display: none;
  }
`;

export const MobileOnly = styled.span`
  display: none;
  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

export const GreetingText = styled.span`
  font-size: 0.95rem;
  color: ${(props) => props.theme.colors.gray};
  white-space: nowrap;
  transition: color 0.2s ease-in;

  @media (max-width: 768px) {
    display: none; /* Hide greeting on mobile to save space */
  }
`;

export const ActionsContainer = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-shrink: 0;

  @media (max-width: 768px) {
    gap: 8px;
  }
`;
