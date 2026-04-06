import styled from "styled-components";

export const Container = styled.div`
  max-width: 900px;
  margin: 40px auto;
  padding: 0 20px;
`;

export const Title = styled.h1`
  font-size: 2rem;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 30px;
`;

export const Section = styled.div`
  background: ${(props) => props.theme.colors.card};
  border-radius: 20px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: ${(props) => props.theme.shadow};
  border: 1px solid ${(props) => props.theme.colors.border};
`;

export const SectionTitle = styled.h2`
  font-size: 1.4rem;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Label = styled.label`
  font-size: 0.9rem;
  color: ${(props) => props.theme.colors.gray};
  font-weight: 600;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid ${(props) => props.theme.colors.border};
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: ${(props) => props.theme.colors.input};
  color: ${(props) => props.theme.colors.text};

  &::placeholder {
    color: ${(props) => props.theme.colors.gray};
  }

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid ${(props) => props.theme.colors.border};
  border-radius: 12px;
  font-size: 1rem;
  background: ${(props) => props.theme.colors.input};
  color: ${(props) => props.theme.colors.text};
  cursor: pointer;
  appearance: none;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
  }

  option {
    background: ${(props) => props.theme.colors.card};
    color: ${(props) => props.theme.colors.text};
  }
`;

export const RoleCheckboxGroup = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 4px;
`;

export const RoleCheckbox = styled.button<{ $active: boolean; $color: string }>`
  padding: 8px 16px;
  border-radius: 20px;
  border: 2px solid ${(props) => (props.$active ? props.$color : props.theme.colors.border)};
  background: ${(props) => (props.$active ? props.$color : "transparent")};
  color: ${(props) => (props.$active ? "#fff" : props.theme.colors.text)};
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${(props) => props.$color};
    opacity: ${(props) => (props.$active ? 0.9 : 1)};
  }
`;
