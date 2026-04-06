import styled from "styled-components";

export const Container = styled.div`
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 20px;
  color: ${(props) => props.theme.colors.text};

  @media (max-width: 768px) {
    margin: 20px auto;
    padding: 0 16px;
  }
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  gap: 16px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const Title = styled.h1`
  font-size: 2rem;
  color: ${(props) => props.theme.colors.text};
  margin: 0;

  @media (max-width: 768px) {
    font-size: 1.6rem;
  }
`;

export const FiltersContainer = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
  background: ${(props) => props.theme.colors.card};
  padding: 20px;
  border-radius: ${(props) => props.theme.radius};
  box-shadow: ${(props) => props.theme.shadow};
  border: 1px solid ${(props) => props.theme.colors.border};

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const SearchField = styled.div`
  flex: 1;
  min-width: 250px;
  position: relative;

  svg {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: ${(props) => props.theme.colors.gray};
  }

  input {
    width: 100%;
    padding: 10px 12px 10px 40px;
    border: 1px solid ${(props) => props.theme.colors.border};
    border-radius: 8px;
    font-size: 1rem;
    background: ${(props) => props.theme.colors.input};
    color: ${(props) => props.theme.colors.text};

    &:focus {
      outline: none;
      border-color: ${(props) => props.theme.colors.primary};
    }
  }
`;

export const FilterSelect = styled.select`
  padding: 10px 16px;
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 8px;
  background: ${(props) => props.theme.colors.input};
  color: ${(props) => props.theme.colors.text};
  font-size: 1rem;
  min-width: 150px;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

export const StatusBadge = styled.span<{ $isActive: boolean }>`
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  background: ${props => props.$isActive
    ? (props.theme.colors.background === '#0F172A' ? '#065F46' : '#e8f5e9')
    : (props.theme.colors.background === '#0F172A' ? '#991B1B' : '#ffebee')};
  color: ${props => props.$isActive
    ? (props.theme.colors.background === '#0F172A' ? '#D1FAE5' : '#2e7d32')
    : (props.theme.colors.background === '#0F172A' ? '#FEE2E2' : '#c62828')};
`;

export const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
`;

export const ActionButton = styled.button<{ $variant: "edit" | "view" | "activate" | "deactivate" | "delete" }>`
  width: 32px;
  height: 32px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;

  ${(props) => {
    switch (props.$variant) {
      case "edit":
        return `
          background: ${props.theme.colors.primary}20;
          color: ${props.theme.colors.primary};
          &:hover { background: ${props.theme.colors.primary}30; }
        `;
      case "view":
        return `
          background: #8b5cf620;
          color: #8b5cf6;
          &:hover { background: #8b5cf630; }
        `;
      case "activate":
        return `
          background: rgba(16, 185, 129, 0.15);
          color: #10b981;
          &:hover { background: rgba(16, 185, 129, 0.25); }
        `;
      case "deactivate":
        return `
          background: rgba(245, 158, 11, 0.15);
          color: #f59e0b;
          &:hover { background: rgba(245, 158, 11, 0.25); }
        `;
      case "delete":
        return `
          background: rgba(239, 68, 68, 0.15);
          color: #ef4444;
          &:hover { background: rgba(239, 68, 68, 0.25); }
        `;
    }
  }}
`;
