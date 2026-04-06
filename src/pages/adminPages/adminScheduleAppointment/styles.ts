import styled from "styled-components";
import { theme } from "../../../styles/theme";

export const Container = styled.div`
  max-width: 800px;
  margin: 40px auto;
  padding: 30px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
`;

export const StepTitle = styled.h3`
  margin: 0 0 16px 0;
  font-size: 1.1rem;
  color: ${theme.colors.text};
  font-weight: 600;
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 8px;
`;

export const FormGroup = styled.div`
  margin-bottom: 24px;
`;

export const ErrorMessage = styled.div`
  background-color: #ffebee;
  color: #c62828;
  padding: 10px;
  border-radius: 6px;
  margin-bottom: 20px;
  font-size: 0.9rem;
`;

export const SearchContainer = styled.div`
  margin-bottom: 30px;
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: ${theme.colors.primary};
  }
`;

export const UserList = styled.div`
  margin-top: 10px;
  max-height: 250px;
  overflow-y: auto;
  border: 1px solid #eee;
  border-radius: 8px;
`;

export const UserItem = styled.div<{ selected: boolean }>`
  padding: 10px 15px;
  border-bottom: 1px solid #eee;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${(props) => (props.selected ? "#f0f7ff" : "white")};
  transition: background-color 0.2s;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background-color: #f9f9f9;
  }

  .info {
    display: flex;
    flex-direction: column;

    span {
      font-weight: 500;
      color: ${theme.colors.text};
    }

    small {
      color: #777;
    }
  }
`;
