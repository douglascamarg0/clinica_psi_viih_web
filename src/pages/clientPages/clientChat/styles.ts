// src/pages/ClientChat/styles.ts
import styled from 'styled-components';
import { theme } from '../../../styles/theme';
import { Link as BackLinkBase } from 'react-router-dom';

// IMPORTAÇÃO CORRETA
import { Input } from '../../../components/input/Input';
import { Button } from '../../../components/button/Button';

// EXTENDER O ESTILO DO COMPONENTE
export const StyledInput = styled(Input)`
  flex: 1;
`;

// Remove global StyledButton if it conflicts, but keep if needed for other files importing it (PsychologistChat does)
// Actually, we will replace usage in both files, so we can replace definitions here.


export const ChatContainer = styled.div`
  max-width: 1200px;
  margin: 10px auto;
  padding: 15px;
  display: flex;
  flex-direction: column;
  height: calc(100vh - 80px);
  gap: 15px;

  @media (max-width: 768px) {
    padding: 10px;
    height: calc(100vh - 70px);
    margin: 0 auto;
  }
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 12px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  
  @media (max-width: 768px) {
    gap: 12px;
  }
`;

export const HeaderInfo = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`;

export const VideoCallButton = styled(Button)`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background-color: ${theme.colors.secondary};
  color: white;
  border-radius: 20px;
  font-size: 0.85rem;
  
  &:hover {
    background-color: #266b2a;
  }

  @media (max-width: 768px) {
    padding: 8px;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    justify-content: center;
    
    span {
      display: none;
    }
  }
`;

export const BackLink = styled(BackLinkBase)`
  color: ${props => props.theme.colors.gray};
  font-size: 0.85rem;
  text-decoration: none;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 4px;

  &:hover {
    color: ${props => props.theme.colors.primary};
  }
`;

export const Title = styled.h2`
  margin: 0;
  font-size: 1.5rem;
  color: ${props => props.theme.colors.text};
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 10px;

  @media (max-width: 768px) {
    font-size: 1.2rem; /* Smaller font on mobile */
  }
`;

export const StatusBadge = styled.span<{ $online: boolean }>`
  font-size: 0.75rem;
  color: ${props => props.$online ? "#4caf50" : props.theme.colors.gray};
  font-weight: 500;
  
  @media (max-width: 768px) {
    font-size: 0.7rem;
    margin-left: 0;
  }
`;

export const MessagesContainer = styled.div`
  flex: 1;
  background: ${(props) => props.theme.colors.background};
  border-radius: ${(props) => props.theme.radius};
  overflow: hidden;
  box-shadow: ${(props) => props.theme.shadow};
`;


export const MessageBubble = styled.div<{ $sender: 'client' | 'psychologist' }>`
  max-width: 85%;
  align-self: ${props => props.$sender === 'client' ? 'flex-end' : 'flex-start'};
  margin-left: ${props => props.$sender === 'client' ? 'auto' : '0'};
  display: flex;
  flex-direction: column;
  gap: 4px;

  @media (max-width: 768px) {
    max-width: 92%;
  }
`;

export const SenderName = styled.div<{ $sender: 'client' | 'psychologist' }>`
  font-size: 0.8rem;
  font-weight: 600;
  color: ${props => props.$sender === 'client' ? theme.colors.primary : theme.colors.secondary};
  text-align: ${props => props.$sender === 'client' ? 'right' : 'left'};
  padding: 0 4px;
`;

export const MessageContent = styled.div<{ $sender: 'client' | 'psychologist' }>`
  background: ${props => props.$sender === 'client' ? props.theme.colors.primary : props.theme.colors.card};
  color: ${props => props.$sender === 'client' ? 'white' : props.theme.colors.text};
  padding: 12px 16px;
  border-radius: ${theme.radius};
  border-bottom-right-radius: ${props => props.$sender === 'client' ? '4px' : theme.radius};
  border-bottom-left-radius: ${props => props.$sender === 'psychologist' ? '4px' : props.theme.radius};
  box-shadow: 0 1px 2px rgba(0,0,0,0.1);
  font-size: 0.95rem;
  line-height: 1.5;
  white-space: pre-wrap; /* Preserve whitespace and line breaks */
  word-break: break-word; /* Break long words */
`;

export const StyledTextArea = styled.textarea`
  flex: 1;
  padding: 12px;
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: ${(props) => props.theme.radius};
  background: ${(props) => props.theme.colors.input};
  color: ${(props) => props.theme.colors.text};
  font-family: inherit;
  font-size: 0.95rem;
  resize: none; /* Disable manual resize */
  min-height: 44px; /* Approximate height of single line input */
  max-height: 120px; /* Max height before scrolling */
  overflow-y: auto;
  outline: none;
  
  &:focus {
    border-color: ${(props) => props.theme.colors.primary};
  }

  &::placeholder {
    color: ${(props) => props.theme.colors.gray};
  }
`;

export const MessageMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  justify-content: flex-end;
  font-size: 0.75rem;
  color: ${(props) => props.theme.colors.gray};
`;

export const MessageTime = styled.span`
  color: inherit;
`;

export const MessageStatus = styled.div<{ $seen: boolean }>`
  color: ${props => props.$seen ? theme.colors.secondary : '#aaa'};
  display: flex;
  align-items: center;
`;

// ESTILO DO SEPARADOR DE DATA
export const Messages = styled.div`
  height: 100%;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  .date-separator {
    text-align: center;
    margin: 20px 0;
    color: ${(props) => props.theme.colors.gray};
    font-size: 0.85rem;
    font-weight: 500;
    position: relative;

    &::before,
    &::after {
      content: '';
      position: absolute;
      top: 50%;
      width: 40%;
      height: 1px;
      background: ${(props) => props.theme.colors.border};
    }

    &::before { left: 0; }
    &::after { right: 0; }
  }

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: ${(props) => props.theme.colors.border};
    border-radius: 3px;
  }
`;

// Responsive Button for Chat
export const ResponsiveSendButton = styled(Button)`
  min-width: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 16px;

  /* Icon spacing on desktop */
  & > svg {
    margin-left: 8px;
  }

  @media (max-width: 768px) {
    min-width: 40px;
    width: 40px;
    height: 40px;
    padding: 0;
    border-radius: 50%;
    
    /* Ensure icon centering */
    display: flex;
    align-items: center;
    justify-content: center;

    /* Remove spacing on mobile for perfect centering */
    & > svg {
      margin-left: 0;
    }
  }
`;

export const ButtonText = styled.span`
  display: inline;
  @media (max-width: 768px) {
    display: none;
  }
`;

export const InputBar = styled.div`
  display: flex;
  gap: 12px;
  padding: 12px; /* Slightly smaller padding */
  background: ${(props) => props.theme.colors.card};
  border-radius: ${(props) => props.theme.radius};
  box-shadow: ${(props) => props.theme.shadow};
  align-items: center;

  > ${StyledInput}, > textarea {
      font-size: 0.95rem; /* Reducing font size slightly */
  }

  > * {
    flex: 1;
  }

  > ${ResponsiveSendButton} {
    flex: none;
  }
`;