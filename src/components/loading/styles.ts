import styled, { keyframes, css } from 'styled-components';

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

interface WrapperProps {
  $fullPage?: boolean;
  $overlay?: boolean;
}

export const SpinnerWrapper = styled.div<WrapperProps>`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  width: 100%;

  ${props => props.$fullPage && css`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: ${props.theme.colors.background};
    z-index: 9999;
  `}

  ${props => props.$overlay && css`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: ${props.theme.colors.background === '#0F172A' ? 'rgba(15, 23, 42, 0.7)' : 'rgba(255, 255, 255, 0.7)'};
    z-index: 100;
  `}
`;

export const Spinner = styled.div<{ size?: string; color?: string }>`
  width: ${props => props.size || '40px'};
  height: ${props => props.size || '40px'};
  border: 4px solid ${(props) => props.theme.colors.border};
  border-top-color: ${props => props.color || props.theme.colors.primary};
  border-radius: 50%;
  animation: ${rotate} 1s linear infinite;
`;
