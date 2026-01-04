import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const Form = styled.form`
  max-width: 400px;
  margin: 80px auto;
  padding: 40px;
  background: white;
  border-radius: ${theme.radius};
  box-shadow: ${theme.shadow};
  text-align: center;
`;