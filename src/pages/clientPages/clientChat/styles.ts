// src/pages/ClientChat/styles.ts
import styled from 'styled-components';
import { theme } from '../../../styles/theme';
import { Link } from 'react-router-dom';

// IMPORTAÇÃO CORRETA
import { Input } from '../../../components/input/Input';
import { Button } from '../../../components/button/Button';

// EXTENDER O ESTILO DO COMPONENTE
const StyledInput = styled(Input)`
  flex: 1;
`;

const StyledButton = styled(Button)`
  min-width: 100px;
`;

export const ChatContainer = styled.div`
  max-width: 900px;
  margin: 40px auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  height: calc(100vh - 140px);
  gap: 20px;
`;

export const Header = styled.div`
  text-align: center;
`;

export const BackLink = styled(Link)`
  color: ${theme.colors.primary};
  font-size: 0.95rem;
  text-decoration: none;
  font-weight: 500;
  display: inline-block;
  margin-bottom: 8px;

  &:hover {
    text-decoration: underline;
  }
`;

export const Title = styled.h2`
  margin: 0;
  font-size: 1.8rem;
  color: ${theme.colors.text};
  font-weight: 600;
`;

export const MessagesContainer = styled.div`
  flex: 1;
  background: ${theme.colors.light};
  border-radius: ${theme.radius};
  overflow: hidden;
  box-shadow: ${theme.shadow};
`;


export const MessageBubble = styled.div<{ sender: 'client' | 'psychologist' }>`
  max-width: 70%;
  align-self: ${props => props.sender === 'client' ? 'flex-end' : 'flex-start'};
  margin-left: ${props => props.sender === 'client' ? 'auto' : '0'};
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const SenderName = styled.div<{ sender: 'client' | 'psychologist' }>`
  font-size: 0.8rem;
  font-weight: 600;
  color: ${props => props.sender === 'client' ? theme.colors.primary : theme.colors.secondary};
  text-align: ${props => props.sender === 'client' ? 'right' : 'left'};
  padding: 0 4px;
`;

export const MessageContent = styled.div<{ sender: 'client' | 'psychologist' }>`
  background: ${props => props.sender === 'client' ? theme.colors.primary : 'white'};
  color: ${props => props.sender === 'client' ? 'white' : '#333'};
  padding: 12px 16px;
  border-radius: ${theme.radius};
  border-bottom-right-radius: ${props => props.sender === 'client' ? '4px' : theme.radius};
  border-bottom-left-radius: ${props => props.sender === 'psychologist' ? '4px' : theme.radius};
  box-shadow: 0 1px 2px rgba(0,0,0,0.1);
  font-size: 0.95rem;
  line-height: 1.5;
`;

export const MessageMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  justify-content: flex-end;
  font-size: 0.75rem;
  color: #999;
`;

export const MessageTime = styled.span`
  color: inherit;
`;

export const MessageStatus = styled.div<{ seen: boolean }>`
  color: ${props => props.seen ? theme.colors.secondary : '#aaa'};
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
    color: #999;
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
      background: #eee;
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
    background: #ccc;
    border-radius: 3px;
  }
`;

export const InputBar = styled.div`
  display: flex;
  gap: 12px;
  padding: 16px;
  background: white;
  border-radius: ${theme.radius};
  box-shadow: ${theme.shadow};

  > * {
    flex: 1;
  }

  > ${StyledButton} {
    flex: none;
    min-width: 100px;
  }
`;