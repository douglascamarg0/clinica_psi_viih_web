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
  background: ${(props) => props.theme.colors.input};
  color: ${(props) => props.theme.colors.text};
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
  }

  &:disabled {
    background: ${(props) => props.theme.isDark ? "#374151" : "#f9f9f9"};
    cursor: not-allowed;
  }

  &::placeholder {
    color: ${(props) => props.theme.colors.gray};
  }
`;

export const GoogleConnection = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px;
  background: ${(props) => props.theme.colors.input};
  border-radius: 12px;
  border: 1px solid ${(props) => props.theme.colors.border};

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 15px;
    text-align: center;
  }
`;

export const Status = styled.div<{ $connected: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: ${(props) => props.$connected 
    ? props.theme.isDark ? "#34d399" : "#2e7d32"
    : props.theme.isDark ? "#f87171" : "#d32f2f"};
`;
