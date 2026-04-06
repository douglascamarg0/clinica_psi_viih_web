import styled from 'styled-components';

export const StyledInput = styled.input`
  width: 100%;
  padding: 14px;
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: ${(props) => props.theme.radius};
  background: ${(props) => props.theme.colors.input};
  color: ${(props) => props.theme.colors.text};
  font-size: 1rem;
  transition: all 0.3s;

  &::placeholder {
    color: ${(props) => props.theme.colors.gray};
    opacity: 0.7;
  }

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
    box-shadow: 0 0 0 3px ${(props) => props.theme.colors.primary}33;
  }
`;