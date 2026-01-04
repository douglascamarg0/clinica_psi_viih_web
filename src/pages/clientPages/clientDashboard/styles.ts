// src/pages/ClientDashboard/styles.ts
import styled from 'styled-components';
import { theme } from '../../../styles/theme';
import { Card } from '../../../components/card/Card';


export const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 40px 20px;
`;

export const Header = styled.div`
  text-align: center;
  margin-bottom: 48px;
`;

export const WelcomeTitle = styled.h1`
  font-size: 2.8rem;
  font-weight: 700;
  color: ${theme.colors.text};
  margin: 0 0 12px;
  letter-spacing: -0.5px;
`;

export const Subtitle = styled.p`
  font-size: 1.2rem;
  color: ${theme.colors.gray};
  margin: 0;
  font-weight: 400;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 28px;
`;

export const ActionCard = styled(Card)`
  display: flex;
  flex-direction: column;
  height: 100%;
  transition: all 0.3s ease;
  padding: 28px;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 16px 32px rgba(0, 0, 0, 0.12);
  }
`;

export const IconWrapper = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: ${props => props.color || theme.colors.primary}15;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  color: ${props => props.color || theme.colors.primary};
`;

export const CardTitle = styled.h3`
  margin: 0 0 12px;
  font-size: 1.35rem;
  font-weight: 600;
  color: ${theme.colors.text};
`;

export const CardDescription = styled.p`
  margin: 0 0 24px;
  color: ${theme.colors.gray};
  font-size: 0.95rem;
  line-height: 1.6;
  flex: 1;
`;

export const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;