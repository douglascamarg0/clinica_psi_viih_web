// src/pages/Forum/Themes/styles.ts
import styled, { keyframes } from 'styled-components';
import { Card } from '../../../components/card/Card';
import { Link } from 'react-router-dom';

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
`;

export const Container = styled.div`
  max-width: 1000px;
  margin: 60px auto;
  padding: 20px;

  @media (max-width: 768px) {
    margin: 20px auto;
    padding: 16px;
  }
`;

export const Title = styled.h1`
  text-align: center;
  font-size: 2.8rem;
  margin: 0 0 16px;
  color: ${(props) => props.theme.colors.text};
  font-weight: 700;
  letter-spacing: -0.5px;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

export const Subtitle = styled.p`
  text-align: center;
  max-width: 600px;
  margin: 0 auto 48px;
  color: ${(props) => props.theme.colors.gray};
  font-size: 1.15rem;
  line-height: 1.6;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  align-items: stretch;
  justify-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

export const ThemeCard = styled(Card)`
  text-align: center;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  padding: 36px 24px;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 280px;
  min-width: 280px;
  width: 100%;
  max-width: 400px;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, ${(props) => props.theme.colors.primary}, ${(props) => props.theme.colors.secondary});
    transform: scaleX(0);
    transition: transform 0.3s ease;
  }

  &:hover {
    transform: translateY(-8px);
    box-shadow: ${(props) => props.theme.shadow};

    &::before {
      transform: scaleX(1);
    }
  }
`;

export const IconWrapper = styled.div<{ $color: string }>`
  width: 80px;
  height: 80px;
  margin: 0 auto 24px;
  border-radius: 24px;
  background: ${(props) => props.$color}15;
  color: ${(props) => props.$color};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  animation: ${float} 4s ease-in-out infinite;

  ${ThemeCard}:hover & {
    transform: scale(1.1);
    background: ${(props) => props.$color}25;
  }
`;

export const ThemeIcon = styled.div`
  font-size: 36px;
  line-height: 1;
`;

export const ThemeName = styled.h3`
  margin: 0 0 16px;
  font-size: 1.4rem;
  color: ${(props) => props.theme.colors.text};
  font-weight: 600;
  flex-shrink: 0;
`;

export const StatsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: auto;
  padding-top: 16px;
  width: 100%;
`;

export const ThemeCount = styled.span<{ $highlight?: boolean }>`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.9rem;
  color: ${(props) => props.$highlight ? props.theme.colors.primary : props.theme.colors.gray};
  font-weight: ${(props) => props.$highlight ? "600" : "400"};
`;

export const AskButton = styled.div`
  max-width: 480px;
  margin: 0 auto 56px;
  position: relative;
  display: flex;
  justify-content: center;

  &::before {
    content: '';
    position: absolute;
    top: -20px;
    left: 50%;
    transform: translateX(-50%);
    width: 200px;
    height: 2px;
    background: linear-gradient(90deg, transparent, ${(props) => props.theme.colors.primary}40, transparent);
  }
`;

export const BackLink = styled(Link)`
  color: ${(props) => props.theme.colors.gray};
  font-size: 0.9rem;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 24px;
  transition: all 0.2s;
  padding: 8px 12px;
  border-radius: 8px;
  background: ${(props) => props.theme.colors.card};

  &:hover {
    color: ${(props) => props.theme.colors.primary};
    background: ${(props) => props.theme.isDark ? "rgba(99, 102, 241, 0.1)" : "#f8fafc"};
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: ${(props) => props.theme.colors.gray};

  svg {
    margin-bottom: 16px;
    opacity: 0.4;
    animation: ${pulse} 2s ease-in-out infinite;
  }

  h3 {
    color: ${(props) => props.theme.colors.text};
    margin-bottom: 8px;
  }
`;

export const HeroSection = styled.div`
  text-align: center;
  padding: 40px 0;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100px;
    height: 3px;
    background: linear-gradient(90deg, ${(props) => props.theme.colors.primary}, ${(props) => props.theme.colors.secondary});
    border-radius: 2px;
  }
`;
