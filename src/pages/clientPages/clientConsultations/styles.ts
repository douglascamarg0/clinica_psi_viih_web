import styled from 'styled-components';
import { Button } from "../../../components/button/Button";

export const Container = styled.div`
  max-width: 1000px;
  margin: 40px auto;
  padding: 20px;
  color: ${(props) => props.theme.colors.text};

  @media (max-width: 768px) {
    margin: 20px auto;
    padding: 16px;
  }
`;

// Responsive Header Layout
export const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  gap: 16px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const ControlsContainer = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    width: 100%;
    flex-direction: column;
    
    & > * {
        width: 100%;
    }
  }
`;

export const SearchWrapper = styled.div`
  position: relative;
  
  @media (max-width: 768px) {
    width: 100%;
  }

  & > svg {
    position: absolute;
    left: 10px;
    top: 50%;
    transform: translateY(-50%);
    color: ${(props) => props.theme.colors.gray};
    z-index: 1;
  }

  & > input {
    padding: 10px 10px 10px 40px;
    border-radius: 8px;
    border: 1px solid ${(props) => props.theme.colors.border};
    background: ${(props) => props.theme.colors.card};
    color: ${(props) => props.theme.colors.text};
    font-size: 16px;
    width: 250px;
    box-sizing: border-box;

    &:focus {
      outline: none;
      border-color: ${(props) => props.theme.colors.primary};
    }

    @media (max-width: 768px) {
      width: 100%;
    }
  }
`;

// Responsive Buttons
export const ButtonText = styled.span`
  display: inline;
  margin-left: 8px;
  white-space: nowrap;
  font-size: 0.85rem;
`;

export const ResponsiveActionButton = styled(Button)`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  border-radius: 8px;
  
  @media (max-width: 768px) {
     width: 100%;
     margin-top: 4px;
  }
`;

export const AppointmentCard = styled.div`
  background: ${(props) => props.theme.colors.card};
  padding: 20px;
  border-radius: ${(props) => props.theme.radius};
  box-shadow: ${(props) => props.theme.shadow};
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  border: 1px solid ${(props) => props.theme.colors.border};
`;