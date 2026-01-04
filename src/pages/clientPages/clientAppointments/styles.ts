import styled from 'styled-components';
import { theme } from '../../../styles/theme';


export const Container = styled.div`
  max-width: 1000px;
  margin: 40px auto;
  padding: 20px;
`;

export const AppointmentCard = styled.div`
  background: white;
  padding: 20px;
  border-radius: ${theme.radius};
  box-shadow: ${theme.shadow};
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
`;