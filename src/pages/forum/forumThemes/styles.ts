// src/pages/Forum/Themes/styles.ts
import styled from 'styled-components';
import { theme } from '../../../styles/theme';
import { Card } from '../../../components/card/Card';
import { Link } from 'react-router-dom';

export const Container = styled.div`
  max-width: 1000px;
  margin: 60px auto;
  padding: 20px;
`;

export const Title = styled.h1`
  text-align: center;
  font-size: 2.6rem;
  margin: 0 0 16px;
  color: ${theme.colors.text};
  font-weight: 700;
`;

export const Subtitle = styled.p`
  text-align: center;
  max-width: 600px;
  margin: 0 auto 48px;
  color: ${theme.colors.gray};
  font-size: 1.1rem;
  line-height: 1.6;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 28px;
`;

export const ThemeCard = styled(Card)`
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 32px 20px;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 16px 32px rgba(0, 0, 0, 0.12);
  }
`;

export const ThemeIcon = styled.div`
  width: 64px;
  height: 64px;
  margin: 0 auto 20px;
  color: ${theme.colors.secondary};
`;

export const ThemeName = styled.h3`
  margin: 0 0 8px;
  font-size: 1.35rem;
  color: ${theme.colors.text};
  font-weight: 600;
`;

export const ThemeCount = styled.p`
  margin: 0;
  color: ${theme.colors.gray};
  font-size: 0.95rem;
`;

export const AskButton = styled.div`
  max-width: 420px;
  margin: 0 auto 48px;
`;

export const BackLink = styled(Link)`
  color: ${theme.colors.gray};
  font-size: 0.9rem;
  text-decoration: none;
  display: inline-block;
  margin-bottom: 16px;
  transition: color 0.2s;

  &:hover {
    color: ${theme.colors.primary};
  }
`;