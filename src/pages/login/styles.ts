import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${(props) =>
    props.theme.colors.background === '#0F172A'
      ? 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)'
      : 'linear-gradient(135deg, #a7c7e7 0%, #f8b8c5 100%)'};
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const Form = styled.form`
  max-width: 400px;
  margin: 80px auto;
  padding: 40px;
  background: ${(props) => props.theme.colors.card};
  border-radius: ${(props) => props.theme.radius};
  box-shadow: ${(props) => props.theme.shadow};
  text-align: center;
  color: ${(props) => props.theme.colors.text};

  @media (max-width: 768px) {
    margin: 20px;
    padding: 24px;
    max-width: 100%;
  }
`;