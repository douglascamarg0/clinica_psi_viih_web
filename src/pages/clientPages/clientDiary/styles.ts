// src/pages/Diary/styles.ts
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { theme } from '../../../styles/theme';
import { Button } from '../../../components/button/Button';
import { Smile, Frown, Meh, Laugh, Cloud } from 'lucide-react';

const StyledButton = styled(Button)``;

interface MoodEntry {
  date: string;
  mood: 'excellent' | 'good' | 'okay' | 'bad' | 'awful';
  note?: string;
}

const moodConfig = {
  excellent: { label: 'Excelente', icon: Laugh, color: '#10b981' },
  good: { label: 'Bom', icon: Smile, color: '#3b82f6' },
  okay: { label: 'Ok', icon: Meh, color: '#f59e0b' },
  bad: { label: 'Ruim', icon: Frown, color: '#ef4444' },
  awful: { label: 'Péssimo', icon: Cloud, color: '#6b7280' }
};

export const Container = styled.div`
  max-width: 1000px;
  margin: 40px auto;
  padding: 20px;

  @media (max-width: 768px) {
    margin: 20px auto;
    padding: 12px;
  }
`;

export const Header = styled.div`
  text-align: center;
  margin-bottom: 40px;

  p {
    color: ${(props) => props.theme.colors.gray};
    font-size: 1.1rem;
    margin: 8px 0 0;
  }
`;

export const BackLink = styled(Link)`
  color: ${(props) => props.theme.colors.primary};
  font-size: 0.95rem;
  text-decoration: none;
  font-weight: 500;
  display: inline-block;
  margin-bottom: 16px;

  &:hover {
    text-decoration: underline;
  }
`;

export const Title = styled.h1`
  font-size: 2.4rem;
  margin: 0 0 8px;
  color: ${(props) => props.theme.colors.text};
  font-weight: 700;
`;

export const DesktopText = styled.span`
  @media (max-width: 480px) {
    display: none;
  }
`;

export const MobileIcon = styled.span`
  display: none;
  @media (max-width: 480px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

export const CalendarHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding: 0 8px;

  h3 {
    margin: 0;
    font-size: 1.5rem;
    text-transform: capitalize;
    color: ${(props) => props.theme.colors.text};
    text-align: center;

    @media (max-width: 480px) {
      font-size: 1.1rem;
    }
  }

  /* USAR StyledButton */
  > ${StyledButton} {
    min-width: 100px;

    @media (max-width: 480px) {
      min-width: auto;
      padding: 8px;
    }
  }
`;

export const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 12px;
  background: ${(props) => props.theme.colors.card};
  padding: 20px;
  border-radius: ${(props) => props.theme.radius};
  box-shadow: ${(props) => props.theme.shadow};
  margin-bottom: 32px;

  @media (max-width: 768px) {
    gap: 8px;
    padding: 12px;
  }

  @media (max-width: 480px) {
    gap: 2px;
    padding: 8px 4px;
  }
`;

export const DayName = styled.div`
  text-align: center;
  font-weight: 600;
  color: ${(props) => props.theme.colors.primary};
  font-size: 0.9rem;
  padding: 8px 0;
`;

export const DayCell = styled.div<{ $isToday?: boolean; $isCurrentMonth?: boolean; $hasEntry?: boolean; $isFuture?: boolean }>`
  aspect-ratio: 1;
  border-radius: ${(props) => props.theme.radius};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
  background: ${props => props.$isToday ? props.theme.colors.primary + '15' : 'transparent'};
  border: ${(props) => props.$isToday 
    ? `2px solid ${props.theme.colors.primary}` 
    : !props.$hasEntry && !props.$isFuture 
      ? `2px dashed ${props.theme.colors.border}` 
      : '2px solid transparent'};
  opacity: ${props => props.$isCurrentMonth ? 1 : 0.4};

  &:hover {
    background: ${(props) => props.theme.colors.light};
    transform: translateY(-2px);
  }

  .date {
    font-weight: 600;
    font-size: 1.1rem;
    color: ${props => props.$isToday ? props.theme.colors.primary : props.theme.colors.text};

    @media (max-width: 480px) {
      font-size: 0.9rem;
    }
  }
`;

export const MoodButton = styled.div<{ mood: MoodEntry['mood'] }>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${(props) => props.theme.colors.card};
  border: 1px solid ${props => moodConfig[props.mood].color};
  color: ${props => moodConfig[props.mood].color};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);

  @media (max-width: 480px) {
    width: 24px;
    height: 24px;
    
    svg {
      width: 14px;
      height: 14px;
    }
  }
`;

export const MoodLegend = styled.div`
  display: flex;
  justify-content: center;
  gap: 24px;
  flex-wrap: wrap;
  padding: 20px;
  background: ${(props) => props.theme.colors.light};
  border-radius: ${(props) => props.theme.radius};

  @media (max-width: 768px) {
    gap: 12px;
    padding: 12px;
  }
`;

export const MoodItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.95rem;
  color: ${(props) => props.theme.colors.gray};
  font-weight: 500;
`;

// === MODAL ===
export const ModalOverlay = styled.div`
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.7); // Escurecer um pouco mais
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 99999; // Z-Index altíssimo para sobrepor tudo (inclusive NavBar corrigida)
  padding: 20px;
  backdrop-filter: blur(4px); // Efeito de blur similar a alguns modais modernos
`;

export const ModalContent = styled.div`
  background: ${(props) => props.theme.colors.card};
  border-radius: 16px; // Arredondamento maior
  width: 100%;
  max-width: 600px; // Um pouco mais largo no desktop
  max-height: 90vh; // Limitar altura para telas pequenas
  overflow-y: auto; // Scroll se necessário
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  position: relative;
  animation: slideUp 0.3s ease-out;

  @keyframes slideUp {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }

  @media (max-width: 480px) {
    height: auto;
    max-height: 95vh;
    border-radius: 12px;
  }
`;

export const ModalHeader = styled.div`
  padding: 24px 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => props.theme.colors.light}; // Fundo leve para o header

  h3 {
    margin: 0;
    font-size: 1.5rem;
    color: ${theme.colors.text};
    display: flex;
    align-items: center;
    gap: 12px;
    font-weight: 700;
  }
  
  @media (max-width: 480px) {
    padding: 20px;
    h3 { font-size: 1.25rem; }
  }
`;

export const ModalClose = styled.button`
  background: ${(props) => props.theme.colors.card};
  border: 1px solid ${(props) => props.theme.colors.border};
  font-size: 1.5rem;
  color: ${(props) => props.theme.colors.gray};
  cursor: pointer;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s;

  &:hover {
    background: ${(props) => props.theme.colors.light};
    color: #ef4444;
    border-color: #ef4444;
  }
`;

export const MoodSelector = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  padding: 40px 32px;
  flex-wrap: wrap;

  @media (max-width: 480px) {
    padding: 24px 16px;
    gap: 12px;
  }
`;

export const MoodOption = styled.div<{ $selected: boolean; $color: string }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
  min-width: 100px;
  border: 2px solid ${props => props.$selected ? props.$color : 'transparent'};
  background: ${props => props.$selected ? props.$color + '10' : props.theme.colors.light};

  &:hover {
    transform: translateY(-4px);
    background: ${(props) => props.theme.colors.card};
    box-shadow: ${(props) => props.theme.shadow};
  }

  span {
    font-weight: 600;
    font-size: 1rem;
    color: ${props => props.$selected ? props.$color : props.theme.colors.gray};
  }

  @media (max-width: 600px) {
    min-width: 80px;
    padding: 12px;
    
    span { font-size: 0.9rem; }
  }
`;

export const TextArea = styled.textarea`
  width: calc(100% - 64px);
  margin: 0 32px;
  padding: 16px;
  border: 2px solid ${(props) => props.theme.colors.border};
  border-radius: 12px;
  background: ${(props) => props.theme.colors.input};
  color: ${(props) => props.theme.colors.text};
  font-size: 1rem;
  resize: vertical;
  min-height: 120px;
  font-family: inherit;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
  }

  @media (max-width: 480px) {
    width: calc(100% - 40px);
    margin: 0 20px;
  }
`;

export const SaveButton = styled(StyledButton)`
  margin: 32px;
  width: calc(100% - 64px);
  height: 48px;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 8px;

  @media (max-width: 480px) {
    margin: 20px;
    width: calc(100% - 40px);
  }
`;