import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const Container = styled.div`
  max-width: 600px;
  margin: 40px auto;
  padding: 20px;
`;

export const FormGroup = styled.div`
  margin-bottom: 16px;

  label {
    display: block;
    margin-bottom: 8px;
    font-weight: 500;
    color: ${theme.colors.text};
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 12px;
  border-radius: ${theme.radius};
  border: 1px solid #ddd;
  font-size: 16px;
  background-color: white;
  cursor: pointer;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
  }

  &:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
  }
`;

export const ErrorMessage = styled.div`
  padding: 12px;
  background-color: #fee;
  color: #c33;
  border-radius: ${theme.radius};
  margin-bottom: 16px;
  border: 1px solid #fcc;
`;

export const SuccessMessage = styled.div`
  padding: 12px;
  background-color: #efe;
  color: #3c3;
  border-radius: ${theme.radius};
  margin-bottom: 16px;
  border: 1px solid #cfc;
`;