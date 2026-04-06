// src/pages/Forum/Questions/styles.ts
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { Input } from '../../../components/input/Input';
import { Button } from '../../../components/button/Button';

export const Container = styled.div`
  max-width: 1000px;
  margin: 40px auto;
  padding: 20px;

  @media (max-width: 768px) {
    margin: 20px auto;
    padding: 16px;
  }
`;

export const BackLink = styled(Link)`
  color: ${(props) => props.theme.colors.gray};
  font-size: 0.9rem;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 20px;
  padding: 8px 14px;
  border-radius: 8px;
  background: ${(props) => props.theme.colors.card};
  transition: all 0.2s;

  &:hover {
    color: ${(props) => props.theme.colors.primary};
    background: ${(props) => props.theme.isDark ? "rgba(99, 102, 241, 0.1)" : "#f8fafc"};
  }
`;

export const Header = styled.h1`
  font-size: 2.4rem;
  margin: 0 0 20px;
  color: ${(props) => props.theme.colors.text};
  font-weight: 700;

  @media (max-width: 768px) {
    font-size: 1.8rem;
  }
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
  background: ${(props) => props.theme.colors.light};
  border-radius: ${(props) => props.theme.radius};

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 16px;
    padding: 16px;
  }
`;

export const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Label = styled.label`
  margin-bottom: 8px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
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
  border: 1.5px solid ${(props) => props.theme.colors.border};
  border-radius: ${(props) => props.theme.radius};
  background: ${(props) => props.theme.colors.card};
  color: ${(props) => props.theme.colors.text};
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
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
  background: ${(props) => props.theme.colors.card};
  padding: 24px;
  border-radius: ${(props) => props.theme.radius};
  box-shadow: ${(props) => props.theme.shadow};
  border-left: 5px solid
    ${(props) =>
    props.answered
      ? props.theme.colors.secondary
      : props.theme.colors.border};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${(props) =>
    props.theme.colors.background === "#0F172A"
      ? "0 20px 25px -5px rgba(0, 0, 0, 0.7)"
      : "0 10px 15px -3px rgba(0, 0, 0, 0.1)"};
  }
`;

export const QuestionHeader = styled.div`
  margin-bottom: 12px;
`;

export const QuestionText = styled.p`
  margin: 0 0 8px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.text};
  line-height: 1.6;
  font-size: 1.05rem;
`;

export const QuestionDate = styled.small`
  color: ${(props) => props.theme.colors.gray};
  font-size: 0.85rem;
`;

export const AnswerBox = styled.div`
  margin-top: 16px;
  padding: 16px;
  background: ${(props) => props.theme.colors.light};
  border-left: 4px solid ${(props) => props.theme.colors.secondary};
  border-radius: 4px ${(props) => props.theme.radius} ${(props) => props.theme.radius}
    4px;
  font-size: 0.95rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.text};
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