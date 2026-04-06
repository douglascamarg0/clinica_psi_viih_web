import styled from "styled-components";

export const Container = styled.div`
  max-width: 800px;
  margin: 40px auto;
  padding: 0 20px;
`;

export const Title = styled.h1`
  font-size: 2rem;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 30px;
  text-align: center;
`;

export const Card = styled.div`
  background: ${(props) => props.theme.colors.card};
  border-radius: 12px;
  padding: 30px;
  box-shadow: ${(props) => props.theme.shadow};
  border: 1px solid ${(props) => props.theme.colors.border};
`;

export const FormGroup = styled.div`
  margin-bottom: 24px;
`;

export const Label = styled.label`
  display: block;
  font-size: 0.95rem;
  color: ${(props) => props.theme.colors.gray};
  font-weight: 600;
  margin-bottom: 8px;
`;

export const Select = styled.select`
  width: 100%;
  padding: 12px;
  border: 2px solid ${(props) => props.theme.colors.border};
  border-radius: 8px;
  font-size: 1rem;
  background-color: ${(props) => props.theme.colors.input};
  color: ${(props) => props.theme.colors.text};
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

export const InfoBox = styled.div`
  background-color: ${(props) => props.theme.colors.secondary}15;
  border-left: 4px solid ${(props) => props.theme.colors.secondary};
  padding: 16px;
  border-radius: 4px;
  margin-bottom: 24px;
  color: ${(props) => props.theme.colors.text};
  font-size: 0.9rem;
  line-height: 1.5;
`;
