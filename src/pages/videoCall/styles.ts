// src/pages/VideoCall/styles.ts
import styled from 'styled-components';
import { theme } from '../../styles/theme';
import { Link } from 'react-router-dom';
import { Button } from '../../components/button/Button';
import { Input } from '../../components/input/Input';
import { Component } from 'react';

// EXTENDER COM styled() PARA EVITAR ERRO
const StyledInput = styled(Input)``;
const StyledButton = styled(Button)``;

export const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 24px;
  height: 100vh;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    padding: 16px;
    height: auto;
  }
`;

export const BackLink = styled(Link)`
  grid-column: 1 / -1;
  color: #666;
  font-size: 0.95rem;
  text-decoration: none;
  display: inline-block;
  margin-bottom: 12px;
  font-weight: 500;

  &:hover {
    text-decoration: underline;
  }
`;

export const VideoSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const VideoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  position: relative;
`;

export const VideoWrapper = styled.div<{ $isSmall?: boolean }>`
  position: relative;
  border-radius: ${theme.radius};
  overflow: hidden;
  box-shadow: ${theme.shadow};
  background: #000;

  ${props => props.$isSmall && `
    position: absolute;
    bottom: 100px;
    right: 20px;
    width: 240px;
    z-index: 10;
  `}
`;

export const VideoPlaceholder = styled.div<{ $isMain: boolean }>`
  height: ${props => props.$isMain ? 'calc(100vh - 280px)' : '180px'};
  background: #111;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: ${props => props.$isMain ? '1.5rem' : '1rem'};
  gap: 12px;

  @media (max-width: 1024px) {
    height: 60vh;
  }
`;

export const VideoLabel = styled.div`
  position: absolute;
  bottom: 12px;
  left: 12px;
  background: rgba(0,0,0,0.7);
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
`;

export const ToggleButton = styled.button<{ $position: string }>`
  position: absolute;
  ${props => props.$position === 'top-right' ? 'top: 12px; right: 12px;' : ''}
  background: rgba(0,0,0,0.6);
  color: white;
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: rgba(0,0,0,0.8);
  }
`;

export const Controls = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  padding: 16px;
  background: white;
  border-radius: ${theme.radius};
  box-shadow: ${theme.shadow};
`;

export const ControlButton = styled(Button) <{ $active?: boolean; $danger?: boolean }>`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props =>
    props.$danger ? '#e74c3c' :
      props.$active ? theme.colors.primary : '#eee'
  };
  color: ${props => props.$active || props.$danger ? 'white' : '#666'};
  padding: 0;

  &:hover {
    background: ${props =>
    props.$danger ? '#c0392b' :
      props.$active ? '#3da69a' : '#ddd'
  };
  }
`;

// === CHAT ===
export const ChatSection = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: white;
  border-radius: ${theme.radius};
  box-shadow: ${theme.shadow};
  overflow: hidden;

  @media (max-width: 1024px) {
    height: 400px;
    margin-top: 20px;
  }
`;

export const MessagesContainer = styled.div`
  flex: 1;
  overflow: hidden;
`;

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

    &::before, &::after {
      content: '';
      position: absolute;
      top: 50%;
      width: 35%;
      height: 1px;
      background: #eee;
    }
    &::before { left: 0; }
    &::after { right: 0; }
  }

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: #ccc;
    border-radius: 3px;
  }
`;

export const MessageBubble = styled.div<{ sender: 'client' | 'psychologist' }>`
  max-width: 80%;
  align-self: ${props => props.sender === 'client' ? 'flex-end' : 'flex-start'};
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const MessageContent = styled.div<{ sender: 'client' | 'psychologist' }>`
  background: ${props => props.sender === 'client' ? theme.colors.primary : '#f0f0f0'};
  color: ${props => props.sender === 'client' ? 'white' : '#333'};
  padding: 10px 14px;
  border-radius: ${theme.radius};
  border-bottom-right-radius: ${props => props.sender === 'client' ? '4px' : theme.radius};
  border-bottom-left-radius: ${props => props.sender === 'psychologist' ? '4px' : theme.radius};
  font-size: 0.95rem;
  line-height: 1.5;
`;

export const MessageMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.7rem;
  color: #999;
  justify-content: flex-end;
`;

export const MessageTime = styled.span``;

export const MessageStatus = styled.span<{ seen: boolean }>`
  font-weight: 500;
  color: ${props => props.seen ? theme.colors.secondary : '#999'};
`;

export const InputBar = styled.div`
  display: flex;
  gap: 12px;
  padding: 16px;
  border-top: 1px solid ${theme.colors.border};


  > ${StyledInput} {
    flex: 1;
  }

  > ${StyledButton} {
    min-width: 90px;
  }
`;