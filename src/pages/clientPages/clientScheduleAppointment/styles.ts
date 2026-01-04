// src/pages/ScheduleAppointment/styles.ts
import styled from 'styled-components';
import { theme } from '../../../styles/theme';
import { Button } from '../../../components/button/Button';
import { Link } from 'react-router-dom';

export const Container = styled.div`
  max-width: 1000px;
  margin: 40px auto;
  padding: 16px;
  overflow-x: hidden; /* PREVINE SCROLL HORIZONTAL */
  
  @media (min-width: 769px) {
    padding: 20px;
  }
`;

export const Header = styled.div`
  text-align: center;
  margin-bottom: 32px;

  h1 {
    font-size: 2.2rem;
    margin: 12px 0 8px;
    color: ${theme.colors.text};
    font-weight: 700;
  }

  p {
    color: ${theme.colors.gray};
    font-size: 1rem;
  }

  @media (min-width: 769px) {
    h1 { font-size: 2.6rem; }
    p { font-size: 1.15rem; }
  }
`;

export const SuccessMessage = styled.div`
  background: #E8F5E9;
  color: #2e7d32;
  padding: 16px;
  border-radius: ${theme.radius};
  text-align: center;
  margin-bottom: 24px;
  font-weight: 600;
  border: 1px solid #4CAF50;
`;

export const CalendarWrapper = styled.div`
  margin-bottom: 32px;
  background: white;
  border-radius: ${theme.radius};
  box-shadow: ${theme.shadow};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 420px; /* ALTURA FIXA PARA EQUILÍBRIO */

  @media (min-width: 769px) {
    flex-direction: row;
    height: 380px; /* ALTURA PADRÃO EM DESKTOP */
  }

  /* CALENDÁRIO: 50% */
  > .react-datepicker {
    flex: 1;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 20px;
    border-right: none;

    @media (min-width: 769px) {
      border-right: 1px solid ${theme.colors.border};
    }
  }

  /* MENSAGEM / HORÁRIOS: 50% */
  > div:last-child {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
`;

export const EmptyTimeMessage = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  color: ${theme.colors.gray};
  background: ${theme.colors.light};
  text-align: center;

  svg {
    margin-bottom: 16px;
    color: #ccc;
  }

  p {
    margin: 0;
    font-size: 1.15rem;
    font-weight: 500;
    max-width: 280px;
    line-height: 1.5;
  }

  @media (min-width: 769px) {
    background: white;
    border-left: 1px solid ${theme.colors.border};
    padding: 40px;
  }
`;

export const TimeGrid = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  padding: 24px;
  background: ${theme.colors.light};
  overflow-y: auto;

  @media (min-width: 480px) {
    grid-template-columns: repeat(4, 1fr);
  }

  @media (min-width: 769px) {
    grid-template-columns: repeat(5, 1fr);
    background: white;
    border-left: 1px solid ${theme.colors.border};
    padding: 24px;
  }
`;
export const TimeSlot = styled.button<{
  available: boolean;
  selected: boolean;
  disabled?: boolean;
}>`
  padding: 10px 6px;
  border: 2px solid;
  border-color: ${props =>
    props.selected ? theme.colors.secondary :
      props.available ? theme.colors.border : '#ddd'
  };
  background: ${props =>
    props.selected ? theme.colors.secondary + '15' :
      props.available ? 'white' : '#f9f9f9'
  };
  color: ${props =>
    props.selected ? theme.colors.secondary :
      props.available ? theme.colors.text : '#aaa'
  };
  border-radius: ${theme.radius};
  font-size: 0.85rem;
  font-weight: 600;
  cursor: ${props => props.available ? 'pointer' : 'not-allowed'};
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-height: 44px; /* TOQUE MÓVEL */

  &:hover {
    ${props => props.available && `
      border-color: ${theme.colors.secondary};
      background: ${theme.colors.secondary}15;
      transform: translateY(-1px);
    `}
  }

  svg {
    flex-shrink: 0;
  }

  @media (max-width: 480px) {
    font-size: 0.8rem;
    padding: 8px 4px;
  }
`;

export const SummaryCard = styled.div`
  background: white;
  padding: 24px;
  border-radius: ${theme.radius};
  box-shadow: ${theme.shadow};
  border-left: 5px solid ${theme.colors.secondary};

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

export const SummaryTitle = styled.h3`
  margin: 0 0 16px;
  font-size: 1.3rem;
  color: ${theme.colors.text};
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const SummaryItem = styled.p`
  margin: 8px 0;
  font-size: 0.95rem;
  color: ${theme.colors.text};

  strong {
    color: ${theme.colors.primary};
  }
`;

export const FormGroup = styled.div`
  margin-bottom: 16px;
`;

export const Label = styled.label`
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
  color: ${theme.colors.text};
  font-size: 0.95rem;
`;

export const SubmitButton = styled(Button)`
  margin-top: 20px;
  background: ${theme.colors.secondary};
  font-weight: 600;
  width: 100%;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const BackLink = styled(Link)`
  color: ${theme.colors.gray};
  font-size: 0.9rem;
  text-decoration: none;
  display: inline-block;
  margin-bottom: 16px;
  transition: color 0.2s;

  &:hover {
    color: ${theme.colors.primary};
  }
`;