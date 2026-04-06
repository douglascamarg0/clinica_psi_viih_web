import styled from "styled-components";

export const Container = styled.div`
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 20px;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
`;

export const Title = styled.h1`
  font-size: 1.8rem;
  color: ${(props) => props.theme.colors.text};
`;

export const FiltersContainer = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
  background: ${(props) => props.theme.colors.card};
  padding: 16px;
  border-radius: 8px;
  box-shadow: ${(props) => props.theme.shadow};
  border: 1px solid ${(props) => props.theme.colors.border};
  flex-wrap: wrap;
`;

export const SearchField = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  background: ${(props) => props.theme.colors.input};
  padding: 10px 16px;
  border-radius: 8px;
  flex: 1;
  min-width: 250px;
  border: 1px solid ${(props) => props.theme.colors.border};

  input {
    border: none;
    background: transparent;
    width: 100%;
    outline: none;
    font-size: 1rem;
    color: ${(props) => props.theme.colors.text};

    &::placeholder {
      color: ${(props) => props.theme.colors.gray};
    }
  }

  svg {
    color: ${(props) => props.theme.colors.gray};
  }
`;

export const FilterSelect = styled.select`
  padding: 10px 16px;
  border-radius: 8px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => props.theme.colors.input};
  font-size: 1rem;
  outline: none;
  min-width: 150px;
  color: ${(props) => props.theme.colors.text};
  cursor: pointer;

  &:focus {
    border-color: ${(props) => props.theme.colors.primary};
  }

  option {
    background: ${(props) => props.theme.colors.card};
    color: ${(props) => props.theme.colors.text};
  }
`;

export const StatusBadge = styled.span<{ $isActive: boolean }>`
  background-color: ${(props) =>
    props.$isActive
      ? props.theme.isDark
        ? "rgba(16, 185, 129, 0.15)"
        : "rgba(46, 125, 50, 0.1)"
      : props.theme.isDark
      ? "rgba(239, 68, 68, 0.15)"
      : "rgba(198, 40, 40, 0.1)"};
  color: ${(props) =>
    props.$isActive
      ? props.theme.isDark
        ? "#34d399"
        : "#2e7d32"
      : props.theme.isDark
      ? "#f87171"
      : "#c62828"};
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 600;
`;

export const RoleBadge = styled.span<{ role: string }>`
  background-color: transparent;
  color: ${(props) => {
    const isDark = props.theme.isDark;
    switch (props.role) {
      case "admin":
        return isDark ? "#60a5fa" : "#1565c0";
      case "psicologa":
        return isDark ? "#c4b5fd" : "#7b1fa2";
      default:
        return isDark ? "#34d399" : "#2e7d32";
    }
  }};
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
`;

export const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
`;

export const ActionButton = styled.button<{ $variant: "edit" | "activate" | "deactivate" | "delete" }>`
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
