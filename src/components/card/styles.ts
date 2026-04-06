import styled from 'styled-components';

export const StyledCard = styled.div`
  background: ${(props) => props.theme.colors.card};
  color: ${(props) => props.theme.colors.text};
  padding: 24px;
  border-radius: ${(props) => props.theme.radius};
  box-shadow: ${(props) => props.theme.shadow};
  border: 1px solid ${(props) => props.theme.colors.border};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-6px);
    border-color: ${(props) => props.theme.colors.primary}80;
    box-shadow: ${(props) =>
    props.theme.colors.background === '#0F172A'
      ? '0 25px 50px -12px rgba(0, 0, 0, 0.7)'
      : '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'};
  }
`;