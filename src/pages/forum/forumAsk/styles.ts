// src/pages/Forum/Ask/styles.ts
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { Button } from '../../../components/button/Button';

export const Container = styled.div`
  max-width: 700px;
  margin: 60px auto;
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
  display: inline-block;
  margin-bottom: 16px;
  transition: color 0.2s;

  &:hover {
    color: ${(props) => props.theme.colors.primary};
  }
`;

export const Title = styled.h1`
  text-align: center;
  font-size: 2.4rem;
  margin: 0 0 16px;
  color: ${(props) => props.theme.colors.text};
  font-weight: 700;

  @media (max-width: 768px) {
    font-size: 1.8rem;
  }
`;

export const Subtitle = styled.p`
  text-align: center;
  max-width: 600px;
  margin: 0 auto 40px;
  color: ${(props) => props.theme.colors.gray};
  font-size: 1.1rem;
  line-height: 1.6;
`;

export const Form = styled.div`
  background: ${(props) => props.theme.colors.card};
  padding: 40px;
  border-radius: ${(props) => props.theme.radius};
  box-shadow: ${(props) => props.theme.shadow};
  color: ${(props) => props.theme.colors.text};
`;

export const FormGroup = styled.div`
  margin-bottom: 24px;
`;

export const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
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
  border: 1.5px solid ${props => props.$hasError ? '#e74c3c' : props.theme.colors.border};
  border-radius: ${(props) => props.theme.radius};
  background: ${(props) => props.theme.colors.card};
  font-size: 1rem;
  color: ${(props) => props.value ? props.theme.colors.text : props.theme.colors.gray};
  cursor: pointer;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: ${props => props.$hasError ? '#e74c3c' : props.theme.colors.primary};
    box-shadow: 0 0 0 3px ${props => props.$hasError ? 'rgba(231, 76, 60, 0.2)' : 'rgba(167, 199, 231, 0.3)'};
  }

  option {
    background: ${(props) => props.theme.colors.card};
    color: ${(props) => props.theme.colors.text};
  }

  option[disabled] {
    color: ${(props) => props.theme.colors.gray};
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
  background: ${(props) => props.theme.colors.secondary};
  font-weight: 600;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background: ${(props) => props.theme.colors.gray};
  }

  &:not(:disabled):hover {
    background: #3da69a;
    transform: translateY(-1px);
  }
`;