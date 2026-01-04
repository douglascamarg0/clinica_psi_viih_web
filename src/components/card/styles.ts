import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const StyledCard = styled.div`
  background: ${theme.colors.white};
  padding: 24px;
  border-radius: ${theme.radius};
  box-shadow: ${theme.shadow};
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-4px);
  }
`;