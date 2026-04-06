import styled from "styled-components";
import { useTheme } from "../../context/theme/ThemeContext";
import { Moon, Sun } from "lucide-react";

const ToggleButton = styled.button`
  background: transparent;
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 50%;
  width: 40px;
  height: 40px;
  min-width: 40px;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${(props) => props.theme.colors.text};
  transition: all 0.2s;
  padding: 0;
  flex-shrink: 0;

  &:hover {
    background: ${(props) => props.theme.colors.light};
  }

  @media (max-width: 768px) {
    width: 36px;
    height: 36px;
    min-width: 36px;
    min-height: 36px;
  }
`;

export const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <ToggleButton
      onClick={toggleTheme}
      title={isDarkMode ? "Modo Claro" : "Modo Escuro"}
    >
      {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
    </ToggleButton>
  );
};
