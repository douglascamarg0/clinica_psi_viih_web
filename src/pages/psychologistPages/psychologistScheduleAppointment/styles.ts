import styled from 'styled-components';
import { theme } from '../../../styles/theme';
import { Input } from '../../../components/input/Input';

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

export const SearchContainer = styled.div`
  margin-bottom: 24px;
`;

export const SearchInput = styled(Input)`
  margin-bottom: 12px;
`;

export const PatientList = styled.div`
  max-height: 250px;
  overflow-y: auto;
  border: 1px solid #eee;
  border-radius: ${theme.radius};
  background: white;
  margin-bottom: 24px;
`;

export const PatientItem = styled.div<{ selected?: boolean }>`
  padding: 12px 16px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  background: ${props => props.selected ? theme.colors.light : 'transparent'};
  transition: background 0.2s;

  &:hover {
    background: #f9f9f9;
  }

  &:last-child {
    border-bottom: none;
  }

  .info {
    display: flex;
    flex-direction: column;
    span {
      font-weight: 600;
      font-size: 0.95rem;
    }
    small {
      color: #666;
      font-size: 0.8rem;
    }
  }
`;

export const StepTitle = styled.h3`
  margin: 24px 0 16px;
  font-size: 1.1rem;
  color: ${theme.colors.text};
  font-weight: 600;
`;

export const SlotGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
  gap: 10px;
  margin-top: 12px;
`;

export const SlotButton = styled.button<{ selected?: boolean; disabled?: boolean }>`
  padding: 8px;
  border-radius: 8px;
  border: 1px solid ${props => props.selected ? theme.colors.primary : '#ddd'};
  background: ${props => props.selected ? theme.colors.primary : 'white'};
  color: ${props => props.selected ? 'white' : theme.colors.text};
  font-size: 0.85rem;
  font-weight: 500;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  opacity: ${props => props.disabled ? 0.3 : 1};
  transition: all 0.2s;

  &:hover:not(:disabled) {
    border-color: ${theme.colors.primary};
    background: ${props => props.selected ? theme.colors.primary : '#f0f0f0'};
  }
`;

export const HistoryContainer = styled.div`
  margin-top: 20px;
  padding: 16px;
  background: #fcfcfc;
  border: 1px solid #eee;
  border-radius: ${theme.radius};
  
  h4 {
    font-size: 0.9rem;
    margin-bottom: 12px;
    color: #444;
  }
`;

export const HistoryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const HistoryItem = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  padding: 6px 0;
  border-bottom: 1px dotted #ddd;
  
  &:last-child {
    border-bottom: none;
  }
`;