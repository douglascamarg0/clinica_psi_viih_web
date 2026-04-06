import styled from "styled-components";
import { Card } from "../../../components/card/Card";

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`;

export const Title = styled.h1`
  font-size: 2rem;
  color: ${(props) => props.theme.colors.text};
  margin: 0;
`;

export const Subtitle = styled.p`
  color: ${(props) => props.theme.colors.gray};
  margin-top: 8px;
`;

export const SectionTitle = styled.h2`
  font-size: 1.5rem;
  color: ${(props) => props.theme.colors.text};
  margin: 40px 0 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
`;

// Form Styles
export const Form = styled.div`
  background: ${(props) => props.theme.colors.card};
  padding: 24px;
  border-radius: 8px;
  box-shadow: ${(props) => props.theme.shadow};
  margin-bottom: 30px;
  border: 1px solid ${(props) => props.theme.colors.border};
`;

export const FormGroup = styled.div`
  margin-bottom: 16px;
`;

export const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.text};
`;

export const Input = styled.input<{ $hasError?: boolean }>`
  width: 100%;
  padding: 12px;
  border: 1px solid ${(props) => (props.$hasError ? "red" : props.theme.colors.border)};
  border-radius: 8px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
  background: ${(props) => props.theme.colors.input};
  color: ${(props) => props.theme.colors.text};

  &:focus {
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

export const SubmitButton = styled.button`
  background-color: ${(props) => props.theme.colors.primary};
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${(props) => props.theme.colors.secondary};
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

export const ErrorMessage = styled.span`
  color: red;
  font-size: 0.875rem;
  margin-top: 4px;
  display: block;
`;

// Layout Components
export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
`;

export const ThemeCard = styled(Card)`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 24px;
`;

export const ThemeIcon = styled.div`
  color: ${(props) => props.theme.colors.primary};
  margin-bottom: 12px;
`;

export const ThemeName = styled.h3`
  margin: 0 0 8px;
  font-size: 1.1rem;
  color: ${(props) => props.theme.colors.text};
`;

// Filter & List Styles
export const FilterContainer = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
`;

export const QuestionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const QuestionCard = styled.div`
  background: ${(props) => props.theme.colors.card};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 8px;
  padding: 20px;
`;

export const QuestionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
`;

export const QuestionTitle = styled.h3`
  font-size: 1.1rem;
  color: ${(props) => props.theme.colors.text};
  margin: 0;
`;

export const QuestionMeta = styled.span`
  font-size: 0.9rem;
  color: ${(props) => props.theme.colors.gray};
`;

export const QuestionContent = styled.p`
  color: ${(props) => props.theme.colors.gray};
  line-height: 1.5;
`;

export const AnswerSection = styled.div`
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid ${(props) => props.theme.colors.border};

  h4 {
    font-size: 0.95rem;
    color: ${(props) => props.theme.colors.text};
    margin-bottom: 12px;
  }
`;

export const AnswerCard = styled.div`
  background: ${(props) => props.theme.colors.input};
  padding: 12px;
  border-radius: 6px;
  margin-bottom: 10px;
  border-left: 3px solid ${(props) => props.theme.colors.secondary};

  strong {
    display: block;
    font-size: 0.9rem;
    color: ${(props) => props.theme.colors.secondary};
    margin-bottom: 4px;
  }

  p {
    margin: 0;
    font-size: 0.95rem;
    color: ${(props) => props.theme.colors.gray};
  }
`;
