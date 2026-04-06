import styled from "styled-components";

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 20000;
  backdrop-filter: blur(5px);
`;

export const ModalContainer = styled.div`
  background: ${(props) => props.theme.colors.card};
  padding: 40px;
  border-radius: 20px;
  width: 90%;
  max-width: 450px;
  box-shadow: ${(props) => props.theme.shadow};
  text-align: center;
`;

export const ModalTitle = styled.h2`
  color: ${(props) => props.theme.colors.primary};
  margin-bottom: 12px;
  font-size: 1.8rem;
`;

export const ModalDescription = styled.p`
  color: ${(props) => props.theme.colors.gray};
  margin-bottom: 30px;
  line-height: 1.5;
`;

export const PasswordInput = styled.input`
  width: 100%;
  padding: 15px;
  border: 2px solid ${(props) => props.theme.colors.border};
  border-radius: 12px;
  font-size: 1.1rem;
  text-align: center;
  margin-bottom: 20px;
  background: ${(props) => props.theme.colors.light};
  color: ${(props) => props.theme.colors.text};
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
    background: ${(props) => props.theme.colors.card};
    box-shadow: 0 0 10px ${(props) => props.theme.colors.primary}33;
  }
`;

export const ErrorMessage = styled.p`
  color: #ef4444; // Standard red for error
  font-size: 0.9rem;
  margin-bottom: 15px;
  font-weight: 500;
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: none;
  color: ${(props) => props.theme.colors.gray};
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: ${(props) => props.theme.colors.light};
    color: ${(props) => props.theme.colors.text};
  }
`;

export const FooterAction = styled.button`
  background: none;
  border: none;
  color: ${(props) => props.theme.colors.gray};
  font-size: 0.95rem;
  margin-top: 20px;
  cursor: pointer;
  font-weight: 500;
  text-decoration: underline;

  &:hover {
    color: ${(props) => props.theme.colors.primary};
  }
`;
