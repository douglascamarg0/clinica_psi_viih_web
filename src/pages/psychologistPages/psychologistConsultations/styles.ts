import styled from "styled-components";
import { Button } from "../../../components/button/Button";
import { theme } from "../../../styles/theme";


// Main Header Container
export const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  gap: 16px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch; /* Stack items full width */
  }
`;

export const ControlsContainer = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    width: 100%;
    flex-direction: column;
    
    & > a {
        width: 100%;
    }
    
    & > a > button {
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
    font-size: 16px;
    width: 250px;
    box-sizing: border-box;
    background: ${(props) => props.theme.colors.input};
    color: ${(props) => props.theme.colors.text};

    @media (max-width: 768px) {
      width: 100%;
    }
  }
`;

// Responsive Text - ALWAYS VISIBLE
export const ButtonText = styled.span`
  display: inline;
  margin-left: 8px;
  white-space: nowrap;
  font-size: 0.85rem;
`;

// Responsive Action Button (Chat/Video/Actions)
export const ResponsiveActionButton = styled(Button)`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 12px;
  border-radius: 8px;
  gap: 6px;
  
  @media (max-width: 768px) {
     width: 100%;
     margin-top: 4px;
     justify-content: center;
  }
`;

// Mobile Accordion Components
export const ActionAccordionContainer = styled.div`
  display: none;
  width: 100%;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

export const AccordionToggle = styled.button<{ $isExpanded: boolean }>`
  width: 100%;
  padding: 10px;
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  font-weight: 600;
  color: #495057;
  transition: all 0.2s;

  &:hover {
    background: #e9ecef;
  }
`;

export const AccordionContent = styled.div<{ $isExpanded: boolean }>`
  display: ${props => props.$isExpanded ? 'flex' : 'none'};
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
  padding: 8px;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 8px;
`;

export const DesktopActions = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const FiltersRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  gap: 16px;
  flex-wrap: wrap;
  background: ${(props) => props.theme.colors.card};
  padding: 16px;
  border-radius: 12px;
  box-shadow: ${(props) => props.theme.shadow};
  border: 1px solid ${(props) => props.theme.colors.border};

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const StatusFilterGroup = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
`;

export const StatusBadgeFilter = styled.button<{ $active: boolean; $color: string }>`
  padding: 6px 14px;
  border-radius: 20px;
  border: 2px solid ${(props) => (props.$active ? props.$color : props.theme.colors.border)};
  background: ${(props) => (props.$active ? props.$color : "transparent")};
  color: ${(props) => (props.$active ? "#fff" : props.theme.colors.text)};
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 4px;

  &:hover {
    border-color: ${(props) => props.$color};
    opacity: 0.9;
  }
`;

export const DateFilterWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${(props) => props.theme.colors.input};
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid ${(props) => props.theme.colors.border};

  input {
    border: none;
    background: transparent;
    font-size: 0.9rem;
    color: ${(props) => props.theme.colors.text};
    outline: none;
    cursor: pointer;
  }

  svg {
    color: ${(props) => props.theme.colors.gray};
  }
`;

export const FilterLabel = styled.span`
  font-size: 0.9rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
  margin-right: 4px;
`;

export const FilterAccordionContainer = styled.div`
  margin-bottom: 24px;
  width: 100%;
`;

export const FilterToggle = styled.button<{ $isOpen: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${(props) => props.theme.colors.card};
  border: 1px solid ${(props) => (props.$isOpen ? props.theme.colors.primary : props.theme.colors.border)};
  padding: 10px 16px;
  border-radius: 8px;
  font-weight: 600;
  color: ${(props) => (props.$isOpen ? props.theme.colors.primary : props.theme.colors.text)};
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: ${(props) => props.theme.shadow};

  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
    background: ${(props) => props.theme.colors.input};
  }
`;

export const FilterContent = styled.div<{ $isOpen: boolean }>`
  max-height: ${props => props.$isOpen ? '500px' : '0'};
  overflow: ${props => props.$isOpen ? 'visible' : 'hidden'};
  opacity: ${props => props.$isOpen ? '1' : '0'};
  transition: all 0.3s ease-in-out;
  margin-top: ${props => props.$isOpen ? '12px' : '0'};
`;

export const TodayButton = styled.button`
  background: ${theme.colors.secondary};
  color: white;
  border: none;
  border-radius: 6px;
  padding: 6px 12px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;


