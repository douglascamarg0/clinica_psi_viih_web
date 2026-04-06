// src/pages/Materials/styles.ts
import styled from 'styled-components';

import { Link } from 'react-router-dom';

export const Container = styled.div`
  max-width: 1200px;
  margin: 40px auto;
  padding: 20px;
`;

export const Header = styled.div`
  text-align: center;
  margin-bottom: 40px;

  p {
    color: ${(props) => props.theme.colors.gray};
    font-size: 1.1rem;
    margin: 8px 0 0;
  }
`;

export const BackLink = styled(Link)`
  color: ${(props) => props.theme.colors.primary};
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
  color: ${(props) => props.theme.colors.text};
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
    color: ${(props) => props.theme.colors.gray};
  }

  input {
    width: 100%;
    padding: 14px 16px 14px 48px;
    border: 1px solid ${(props) => props.theme.colors.border};
    border-radius: ${(props) => props.theme.radius};
    background: ${(props) => props.theme.colors.input};
    color: ${(props) => props.theme.colors.text};
    font-size: 1rem;
    transition: all 0.2s;

    &:focus {
      outline: none;
      border-color: ${(props) => props.theme.colors.primary};
      box-shadow: 0 0 0 3px ${(props) => props.theme.colors.primary}15;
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
  border-radius: ${(props) => props.theme.radius};
  background: ${(props) =>
    props.$active ? props.theme.colors.primary : props.theme.colors.input};
  color: ${(props) => (props.$active ? "white" : props.theme.colors.gray)};
  font-weight: 500;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${(props) =>
    props.$active ? props.theme.colors.primary : props.theme.colors.light};
  }

  svg {
    color: ${(props) => (props.$active ? "white" : props.theme.colors.gray)};
  }
`;

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
`;

export const MaterialCard = styled.div`
  background: ${(props) => props.theme.colors.card};
  border-radius: ${(props) => props.theme.radius};
  box-shadow: ${(props) => props.theme.shadow};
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
  color: ${(props) => props.theme.colors.gray};
  display: flex;
  gap: 8px;
  align-items: center;
`;

export const MaterialContent = styled.div`
  padding: 16px;
  flex: 1;

  p {
    margin: 0;
    color: ${(props) => props.theme.colors.text};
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
  background: ${(props) => props.theme.colors.light};
  color: ${(props) => props.theme.colors.primary};
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
`;

export const ExerciseSection = styled.div`
  padding: 0 16px 16px;
  border-top: 1px dashed ${(props) => props.theme.colors.border};
  margin-top: 16px;

  h4 {
    margin: 16px 0 12px;
    font-size: 1rem;
    color: ${(props) => props.theme.colors.text};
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
  color: ${(props) =>
    props.$checked ? props.theme.colors.secondary : props.theme.colors.border};
  transition: all 0.2s;

  &:hover {
    color: ${(props) =>
    props.$checked ? props.theme.colors.secondary : props.theme.colors.gray};
  }
`;

export const ExerciseLabel = styled.span<{ $checked: boolean }>`
  flex: 1;
  font-size: 0.95rem;
  color: ${(props) =>
    props.$checked ? props.theme.colors.gray : props.theme.colors.text};
  text-decoration: ${(props) => (props.$checked ? "line-through" : "none")};
`;

export const DownloadButton = styled.a<{ $color: string }>`
  margin: 16px;
  margin-top: auto;
  background: ${(props) => props.$color};
  color: white;
  padding: 12px 20px;
  border-radius: ${(props) => props.theme.radius};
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
  color: ${(props) => props.theme.colors.gray};

  svg {
    margin-bottom: 16px;
    color: ${(props) => props.theme.colors.border};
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