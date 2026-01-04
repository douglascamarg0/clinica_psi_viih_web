// src/pages/Forum/Ask/styles.ts
import styled from 'styled-components';
import { theme } from '../../../styles/theme';
import { Link } from 'react-router-dom';
import { Button } from '../../../components/button/Button';

export const Container = styled.div`
  max-width: 700px;
  margin: 60px auto;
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

export const Title = styled.h1`
  text-align: center;
  font-size: 2.4rem;
  margin: 0 0 16px;
  color: ${theme.colors.text};
  font-weight: 700;
`;

export const Subtitle = styled.p`
  text-align: center;
  max-width: 600px;
  margin: 0 auto 40px;
  color: ${theme.colors.gray};
  font-size: 1.1rem;
  line-height: 1.6;
`;

export const Form = styled.div`
  background: white;
  padding: 40px;
  border-radius: ${theme.radius};
  box-shadow: ${theme.shadow};
`;

export const FormGroup = styled.div`
  margin-bottom: 24px;
`;

export const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: ${theme.colors.text};
  font-size: 1rem;

  &::after {
    content: '${props => props.children?.toString().includes('*') ? ' *' : ''}';
    color: #e74c3c;
    font-weight: bold;
  }
`;

export const Select = styled.select<{ $hasError?: boolean }>`
  width: 100%;
  padding: 14px;
  border: 1.5px solid ${props => props.$hasError ? '#e74c3c' : theme.colors.border};
  border-radius: ${theme.radius};
  background: white;
  font-size:997 1rem;
  color: ${props => props.value ? theme.colors.text : '#aaa'};
  cursor: pointer;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: ${props => props.$hasError ? '#e74c3c' : theme.colors.primary};
    box-shadow: 0 0 0 3px ${props => props.$hasError ? 'rgba(231, 76, 60, 0.2)' : 'rgba(167, 199, 231, 0.3)'};
  }

  option[disabled] {
    color: #ccc;
  }
`;

export const ErrorMessage = styled.small`
  color: #e74c3c;
  font-size: 0.85rem;
  margin-top: 6px;
  display: block;
`;

export const SubmitButton = styled(Button)`
  margin-top: 16px;
  background: ${theme.colors.secondary};
  font-weight: 600;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background: ${theme.colors.gray};
  }

  &:not(:disabled):hover {
    background: #3da69a;
    transform: translateY(-1px);
  }
`;