// src/pages/Forum/Questions/styles.ts
import styled from 'styled-components';
import { theme } from '../../../styles/theme';
import { Link } from 'react-router-dom';
import { Input } from '../../../components/input/Input';
import { Button } from '../../../components/button/Button';


export const Container = styled.div`
  max-width: 1000px;
  margin: 40px auto;
  padding: 20px;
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

export const Header = styled.h1`
  font-size: 2.4rem;
  margin: 0 0 20px;
  color: ${theme.colors.text};
  font-weight: 700;
`;

export const ActionBar = styled.div`
  margin-bottom: 32px;
`;

export const AskButton = styled.div`
  max-width: 380px;
  margin: 0 auto;
`;

export const FilterBar = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
  padding: 20px;
  background: ${theme.colors.light};
  border-radius: ${theme.radius};
`;

export const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Label = styled.label`
  margin-bottom: 8px;
  font-weight: 600;
  color: ${theme.colors.text};
  font-size: 0.95rem;
`;

export const SearchInput = styled(Input)`
  min-width: 0;
`;

export const AgeInput = styled(Input)`
  width: 100%;
`;

export const SexSelect = styled.select`
  padding: 12px 14px;
  border: 1.5px solid ${theme.colors.border};
  border-radius: ${theme.radius};
  background: white;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(167, 199, 231, 0.3);
  }
`;

export const StatusSelect = styled(SexSelect)``;

export const QuestionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const QuestionCard = styled.div<{ answered?: boolean }>`
  background: white;
  padding: 24px;
  border-radius: ${theme.radius};
  box-shadow: ${theme.shadow};
  border-left: 5px solid ${props => props.answered ? theme.colors.secondary : '#e0e0e0'};
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
  }
`;

export const QuestionHeader = styled.div`
  margin-bottom: 12px;
`;

export const QuestionText = styled.p`
  margin: 0 0 8px;
  font-weight: 500;
  color: ${theme.colors.text};
  line-height: 1.6;
  font-size: 1.05rem;
`;

export const QuestionDate = styled.small`
  color: ${theme.colors.gray};
  font-size: 0.85rem;
`;

export const AnswerBox = styled.div`
  margin-top: 16px;
  padding: 16px;
  background: ${theme.colors.light};
  border-left: 4px solid ${theme.colors.secondary};
  border-radius: 0 ${theme.radius} ${theme.radius} 0;
  font-size: 0.95rem;
  line-height: 1.6;
  color: ${theme.colors.text};
`;

export const Pagination = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 40px;
  font-size: 0.95rem;
`;

export const PageButton = styled(Button)`
  min-width: 100px;
  padding: 8px 16px;
  font-size: 0.9rem;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;