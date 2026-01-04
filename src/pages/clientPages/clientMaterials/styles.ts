// src/pages/Materials/styles.ts
import styled from 'styled-components';

import { Link } from 'react-router-dom';
import { theme } from '../../../styles/theme';

export const Container = styled.div`
  max-width: 1200px;
  margin: 40px auto;
  padding: 20px;
`;

export const Header = styled.div`
  text-align: center;
  margin-bottom: 40px;

  p {
    color: ${theme.colors.gray};
    font-size: 1.1rem;
    margin: 8px 0 0;
  }
`;

export const BackLink = styled(Link)`
  color: ${theme.colors.primary};
  font-size: 0.95rem;
  text-decoration: none;
  font-weight: 500;
  display: inline-block;
  margin-bottom: 16px;

  &:hover {
    text-decoration: underline;
  }
`;

export const Title = styled.h1`
  font-size: 2.4rem;
  margin: 0 0 8px;
  color: ${theme.colors.text};
  font-weight: 700;
`;

export const SearchBar = styled.div`
  position: relative;
  max-width: 600px;
  margin: 0 auto 32px;

  svg {
    position: absolute;
    left: 16px;
    top: 50%;
    transform: translateY(-50%);
    color: #999;
  }

  input {
    width: 100%;
    padding: 14px 16px 14px 48px;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius};
    font-size: 1rem;
    transition: all 0.2s;

    &:focus {
      outline: none;
      border-color: ${theme.colors.primary};
      box-shadow: 0 0 0 3px ${theme.colors.primary}15;
    }
  }
`;

export const Tabs = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 32px;
  flex-wrap: wrap;
  padding: 0 16px;
`;

export const Tab = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border: none;
  border-radius: ${theme.radius};
  background: ${props => props.$active ? theme.colors.primary : '#f3f4f6'};
  color: ${props => props.$active ? 'white' : '#555'};
  font-weight: 500;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${props => props.$active ? theme.colors.primary : '#e5e7eb'};
  }

  svg {
    color: ${props => props.$active ? 'white' : '#666'};
  }
`;

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
`;

export const MaterialCard = styled.div`
  background: white;
  border-radius: ${theme.radius};
  box-shadow: ${theme.shadow};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0,0,0,0.1);
  }
`;

export const MaterialHeader = styled.div<{ $color: string }>`
  background: ${props => props.$color};
  color: white;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 600;
`;

export const MaterialTitle = styled.h3`
  margin: 0;
  font-size: 1.2rem;
`;

export const MaterialMeta = styled.div`
  padding: 12px 16px 0;
  font-size: 0.85rem;
  color: #777;
  display: flex;
  gap: 8px;
  align-items: center;
`;

export const MaterialContent = styled.div`
  padding: 16px;
  flex: 1;

  p {
    margin: 0;
    color: #444;
    line-height: 1.6;
  }
`;

export const MaterialTags = styled.div`
  padding: 0 16px 16px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

export const Tag = styled.span`
  background: ${theme.colors.light};
  color: ${theme.colors.primary};
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
`;

export const ExerciseSection = styled.div`
  padding: 0 16px 16px;
  border-top: 1px dashed ${theme.colors.border};
  margin-top: 16px;

  h4 {
    margin: 16px 0 12px;
    font-size: 1rem;
    color: ${theme.colors.text};
  }
`;

export const ExerciseItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
`;

export const ExerciseCheckbox = styled.button<{ $checked: boolean }>`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  color: ${props => props.$checked ? theme.colors.secondary : '#ccc'};
  transition: all 0.2s;

  &:hover {
    color: ${props => props.$checked ? theme.colors.secondary : '#999'};
  }
`;

export const ExerciseLabel = styled.span<{ $checked: boolean }>`
  flex: 1;
  font-size: 0.95rem;
  color: ${props => props.$checked ? '#666' : '#333'};
  text-decoration: ${props => props.$checked ? 'line-through' : 'none'};
`;

export const DownloadButton = styled.a<{ $color: string }>`
  margin: 16px;
  margin-top: auto;
  background: ${props => props.$color};
  color: white;
  padding: 12px 20px;
  border-radius: ${theme.radius};
  text-decoration: none;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s;

  &:hover {
    background: ${props => props.$color + 'dd'};
    transform: translateY(-1px);
  }
`;

export const EmptyState = styled.div`
  grid-column: 1 / -1;
  text-align: center;
  padding: 80px 20px;
  color: #999;

  svg {
    margin-bottom: 16px;
    color: #ddd;
  }

  p {
    font-size: 1.3rem;
    margin: 0 0 8px;
    font-weight: 500;
  }

  span {
    font-size: 0.95rem;
  }
`;