// src/pages/Diary/styles.ts
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { theme } from '../../../styles/theme';
import { Button } from '../../../components/button/Button';
import { Smile, Frown, Meh, Laugh, Heart, Zap, Cloud, Sun, Calendar } from 'lucide-react';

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
`;

export const Header = styled.div`
  text-align: center;
  margin-bottom: 40px;

  p {
    color: ${theme.colors.gray};
    font-size: 1.1rem;
    margin: 8px 0 0;
  }
`;

export const BackLink = styled(Link)`
  color: ${theme.colors.primary};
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
  color: ${theme.colors.text};
  font-weight: 700;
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
    color: ${theme.colors.text};
  }

  /* USAR StyledButton */
  > ${StyledButton} {
    min-width: 100px;
  }
`;

export const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 12px;
  background: white;
  padding: 20px;
  border-radius: ${theme.radius};
  box-shadow: ${theme.shadow};
  margin-bottom: 32px;
`;

export const DayName = styled.div`
  text-align: center;
  font-weight: 600;
  color: ${theme.colors.primary};
  font-size: 0.9rem;
  padding: 8px 0;
`;

export const DayCell = styled.div<{ $isToday?: boolean; $isCurrentMonth?: boolean }>`
  aspect-ratio: 1;
  border-radius: ${theme.radius};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
  background: ${props => props.$isToday ? theme.colors.primary + '15' : 'transparent'};
  border: ${props => props.$isToday ? `2px solid ${theme.colors.primary}` : '2px solid transparent'};
  opacity: ${props => props.$isCurrentMonth ? 1 : 0.4};

  &:hover {
    background: ${theme.colors.light};
    transform: translateY(-2px);
  }

  .date {
    font-weight: 600;
    font-size: 1.1rem;
    color: ${props => props.$isToday ? theme.colors.primary : '#444'};
  }
`;

export const MoodButton = styled.div<{ mood: MoodEntry['mood'] }>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${props => moodConfig[props.mood].color};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
`;

export const MoodLegend = styled.div`
  display: flex;
  justify-content: center;
  gap: 24px;
  flex-wrap: wrap;
  padding: 20px;
  background: ${theme.colors.light};
  border-radius: ${theme.radius};
`;

export const MoodItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.95rem;
  color: #555;
  font-weight: 500;
`;

// === MODAL ===
export const ModalOverlay = styled.div`
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
`;

export const ModalContent = styled.div`
  background: white;
  border-radius: ${theme.radius};
  width: 100%;
  max-width: 500px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.2);
  overflow: hidden;
`;

export const ModalHeader = styled.div`
  padding: 24px 24px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid ${theme.colors.border};

  h3 {
    margin: 0;
    font-size: 1.4rem;
    color: ${theme.colors.text};
    display: flex;
    align-items: center;
    gap: 8px;
  }
`;

export const ModalClose = styled.button`
  background: none;
  border: none;
  font-size: 1.8rem;
  color: #999;
  cursor: pointer;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;

  &:hover {
    background: #f0f0f0;
  }
`;

export const MoodSelector = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  padding: 32px 20px;
  flex-wrap: wrap;
`;

export const MoodOption = styled.div<{ $selected: boolean; $color: string }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px;
  border-radius: ${theme.radius};
  cursor: pointer;
  transition: all 0.2s;
  min-width: 80px;
  border: 2px solid ${props => props.$selected ? props.$color : '#eee'};
  background: ${props => props.$selected ? props.$color + '15' : 'white'};

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(0,0,0,0.1);
  }

  span {
    font-weight: 600;
    font-size: 0.9rem;
    color: ${props => props.$selected ? props.$color : '#555'};
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 16px;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius};
  font-size: 1rem;
  resize: vertical;
  min-height: 100px;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px ${theme.colors.primary}15;
  }
`;

export const SaveButton = styled(StyledButton)`
  margin: 20px;
  background: ${theme.colors.primary};

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;