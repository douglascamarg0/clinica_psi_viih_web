import styled from "styled-components";

export const Container = styled.div`
  max-width: 800px;
  margin: 40px auto;
  padding: 0 20px;
  color: ${(props) => props.theme.colors.text};
`;

export const ProfileCard = styled.div`
  background: ${(props) => props.theme.colors.card};
  border-radius: 20px;
  padding: 40px;
  box-shadow: ${(props) => props.theme.shadow};
  border: 1px solid ${(props) => props.theme.colors.border};

  @media (max-width: 600px) {
    padding: 24px;
  }
`;

export const ProfileHeader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 40px;
  text-align: center;
`;

export const AvatarWrapper = styled.div`
  width: 120px;
  height: 120px;
  background: ${props => props.theme.colors.primary}15;
  color: ${props => props.theme.colors.primary};
  border-radius: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
`;

export const UserName = styled.h1`
  font-size: 2rem;
  color: ${(props) => props.theme.colors.text};
  margin: 0;
`;

export const UserRole = styled.span`
  font-size: 1rem;
  color: ${(props) => props.theme.colors.gray};
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

export const InfoSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  margin-bottom: 40px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const InfoGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Label = styled.span`
  font-size: 0.9rem;
  color: ${(props) => props.theme.colors.gray};
  font-weight: 600;
`;

export const Value = styled.span`
  font-size: 1.1rem;
  color: ${(props) => props.theme.colors.text};
`;

export const EditButtonWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 20px;
`;

export const FormGroup = styled.div`
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const FormInput = styled.input`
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
    box-shadow: 0 0 10px ${(props) => props.theme.colors.primary}33;
  }
`;

export const FormActions = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 30px;
`;
