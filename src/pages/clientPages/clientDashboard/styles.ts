// src/pages/ClientDashboard/styles.ts
import styled from 'styled-components';
import { Card } from '../../../components/card/Card';

export const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 40px 20px;

  @media (max-width: 768px) {
    padding: 20px 16px;
  }
`;

export const Header = styled.div`
  text-align: center;
  margin-bottom: 48px;
`;

export const WelcomeTitle = styled.h1`
  font-size: 2.8rem;
  font-weight: 700;
  color: ${(props) => props.theme.colors.text};
  margin: 0 0 12px;
  letter-spacing: -0.5px;

  @media (max-width: 768px) {
    font-size: 1.8rem;
  }
`;

export const Title = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 24px;
`;

export const Subtitle = styled.p`
  font-size: 1.2rem;
  color: ${(props) => props.theme.colors.gray};
  margin: 0;
  font-weight: 400;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 28px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

export const ActionCard = styled(Card)`
  height: 100%;
`;

export const IconWrapper = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: ${props => props.color || props.theme.colors.primary}15;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  color: ${props => props.color || props.theme.colors.primary};
`;

export const CardTitle = styled.h3`
  margin: 0 0 12px;
  font-size: 1.35rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
`;

export const CardDescription = styled.p`
  margin: 0 0 24px;
  color: ${(props) => props.theme.colors.gray};
  font-size: 0.95rem;
  line-height: 1.6;
  flex: 1;
`;

export const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;