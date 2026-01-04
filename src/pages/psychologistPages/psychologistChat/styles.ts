import styled from 'styled-components';
import { theme } from '../../../styles/theme';

export const ChatContainer = styled.div`
  max-width: 800px;
  margin: 40px auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  height: calc(100vh - 140px);
`;

export const Messages = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  background: #f9f9f9;
  border-radius: ${theme.radius};
  margin-bottom: 16px;
`;

export const Message = styled.div<{ isPsychologist?: boolean }>`
  max-width: 70%;
  margin: 8px 0;
  padding: 12px 16px;
  border-radius: ${theme.radius};
  background: ${({ isPsychologist }) => isPsychologist ? theme.colors.primary : '#e9ecef'};
  color: ${({ isPsychologist }) => isPsychologist ? 'white' : '#333'};
  align-self: ${({ isPsychologist }) => isPsychologist ? 'flex-end' : 'flex-start'};
  margin-left: ${({ isPsychologist }) => isPsychologist ? 'auto' : '0'};
`;