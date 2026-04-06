import styled from "styled-components";

export const Container = styled.div`
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 20px;
`;

export const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;

  h2 {
    color: ${(props) => props.theme.colors.text};
    font-size: 1.8rem;
  }
`;

export const FilterAccordionContainer = styled.div`
  background: ${(props) => props.theme.colors.card};
  border-radius: 12px;
  box-shadow: ${(props) => props.theme.shadow};
  margin-bottom: 24px;
  overflow: hidden;
  border: 1px solid ${(props) => props.theme.colors.border};
`;

export const FilterToggle = styled.div<{ $isOpen: boolean }>`
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  background: ${(props) => (props.$isOpen ? props.theme.colors.input : props.theme.colors.card)};
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
  user-select: none;
  transition: background 0.2s;

  &:hover {
    background: ${(props) => props.theme.colors.input};
  }
`;

export const FilterContent = styled.div<{ $isOpen: boolean }>`
  max-height: ${(props) => (props.$isOpen ? "500px" : "0")};
  opacity: ${(props) => (props.$isOpen ? "1" : "0")};
  overflow: hidden;
  transition: all 0.3s ease-in-out;
  border-top: ${(props) => (props.$isOpen ? `1px solid ${props.theme.colors.border}` : "none")};
`;

export const FiltersRow = styled.div`
  padding: 20px;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  align-items: center;
`;

export const SearchWrapper = styled.div`
  position: relative;
  flex: 1;
  min-width: 250px;

  input {
    width: 100%;
    padding: 10px 10px 10px 40px;
    border: 1px solid ${(props) => props.theme.colors.border};
    border-radius: 8px;
    font-size: 0.95rem;
    outline: none;
    transition: border-color 0.2s;
    background: ${(props) => props.theme.colors.input};
    color: ${(props) => props.theme.colors.text};

    &:focus {
      border-color: ${(props) => props.theme.colors.primary};
    }
  }

  svg {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: ${(props) => props.theme.colors.gray};
  }
`;

export const FilterLabel = styled.span`
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
  font-size: 0.9rem;
  margin-right: 4px;
`;

export const StatusFilterGroup = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
`;

export const StatusBadgeFilter = styled.div<{
    $active: boolean;
    $color: string;
}>`
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid
    ${(props) => (props.$active ? props.$color : props.theme.colors.border)};
  background-color: ${(props) =>
        props.$active ? props.$color : "transparent"};
  color: ${(props) => (props.$active ? "#fff" : props.theme.colors.text)};
  font-weight: ${(props) => (props.$active ? "600" : "400")};

  &:hover {
    border-color: ${(props) => props.$color};
    color: ${(props) => (props.$active ? "#fff" : props.$color)};
  }
`;

export const DateFilterWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${(props) => props.theme.colors.input};
  border: 1px solid ${(props) => props.theme.colors.border};
  padding: 6px 12px;
  border-radius: 8px;

  input {
    border: none;
    outline: none;
    color: ${(props) => props.theme.colors.text};
    font-family: inherit;
    background: transparent;
  }
  
  svg {
    color: ${(props) => props.theme.colors.gray};
  }
`;

export const TodayButton = styled.button`
  background: none;
  border: 1px solid ${(props) => props.theme.colors.primary};
  color: ${(props) => props.theme.colors.primary};
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;

  &:hover {
    background: ${(props) => props.theme.colors.primary};
    color: white;
  }
`;

// Responsive Table Actions
export const DesktopActions = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;

  @media (max-width: 900px) {
    display: none;
  }
`;

export const ActionAccordionContainer = styled.div`
  display: none;
  width: 100%;
  margin-top: 8px;

  @media (max-width: 900px) {
    display: block;
  }
`;

export const AccordionToggle = styled.div<{ $isExpanded: boolean }>`
  color: ${(props) => props.theme.colors.primary};
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  font-size: 0.9rem;
`;

export const AccordionContent = styled.div<{ $isExpanded: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 10px;
  max-height: ${(props) => (props.$isExpanded ? "200px" : "0")};
  overflow: hidden;
  transition: max-height 0.3s ease;
`;

export const ResponsiveActionButton = styled.button<{
    variant?: "primary" | "secondary" | "danger" | "accent";
}>`
  display: flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 0.85rem;
  transition: opacity 0.2s;
  width: 100%; /* Full width on mobile */
  
  background-color: ${(props) => {
        switch (props.variant) {
            case "secondary":
                return props.theme.colors.secondary;
            case "danger":
                return "#ff4d4d";
            case "accent":
                return props.theme.colors.secondary;
            default:
                return props.theme.colors.primary;
        }
    }};
  color: white;

  &:hover {
    opacity: 0.9;
  }

  @media (min-width: 901px) {
    width: auto; /* Auto width on desktop */
  }
`;

export const ButtonText = styled.span`
  margin-left: 6px;
`;
