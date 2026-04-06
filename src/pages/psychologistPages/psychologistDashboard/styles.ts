import styled from 'styled-components';
import { Card } from '../../../components/card/Card';

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  max-width: 1200px;
  margin: 40px auto;
  padding: 20px;
  color: ${(props) => props.theme.colors.text};

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    margin: 20px auto;
    padding: 16px;
    gap: 20px;
  }
`;

export const DashboardCard = styled(Card)`
  height: 100%;

  h3 {
    margin-top: 16px;
    margin-bottom: 12px;
    color: ${(props) => props.theme.colors.text};
  }

  p {
    color: ${(props) => props.theme.colors.gray};
    margin-bottom: 24px;
    flex-grow: 1;
  }
`;