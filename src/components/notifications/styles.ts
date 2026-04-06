
import styled from 'styled-components';

export const NotificationContainer = styled.div`
  position: relative;
  display: inline-block;
`;

export const BellButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${(props) => props.theme.colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: 50%;
  transition: background 0.2s;
  position: relative;

  &:hover {
    background-color: ${(props) => props.theme.colors.light};
  }

  svg {
    color: ${(props) => props.theme.colors.text};
  }
`;

export const Badge = styled.span`
  position: absolute;
  top: 6px;
  right: 6px;
  background-color: #d32f2f;
  color: white;
  font-size: 0.65rem;
  font-weight: bold;
  padding: 1px 4px;
  border-radius: 10px;
  min-width: 14px;
  height: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid ${(props) => props.theme.colors.background};
`;

export const Dropdown = styled.div`
  position: absolute;
  right: 0;
  top: 100%;
  margin-top: 12px;
  width: 320px;
  background-color: ${(props) => props.theme.colors.background};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.15);
  z-index: 10001;
  overflow: hidden;
  animation: slideDown 0.2s ease-out;

  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 768px) {
    position: fixed;
    top: 60px;
    right: 10px;
    left: 10px;
    width: auto;
  }
`;

export const Header = styled.div`
  padding: 12px 16px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${(props) => props.theme.colors.background};

  h3 {
    margin: 0;
    font-size: 1rem;
    color: ${(props) => props.theme.colors.text};
  }
`;

export const MarkAllButton = styled.button`
  background: none;
  border: none;
  color: ${(props) => props.theme.colors.primary};
  font-size: 0.75rem;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;

  &:hover {
    text-decoration: underline;
    background-color: ${(props) => props.theme.colors.light};
  }
`;

export const NotificationList = styled.div`
  max-height: 400px;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: ${(props) => props.theme.colors.border};
    border-radius: 3px;
  }
`;

export const NotificationItem = styled.div<{ $isRead: boolean }>`
  padding: 12px 16px;
  display: flex;
  gap: 12px;
  cursor: pointer;
  transition: background 0.2s;
  background-color: ${(props) => (props.$isRead ? 'transparent' : (props.theme.isDark ? 'rgba(124, 58, 237, 0.1)' : 'rgba(124, 58, 237, 0.05)'))};
  border-bottom: 1px solid ${(props) => props.theme.colors.border};

  &:hover {
    background-color: ${(props) => props.theme.colors.light};
  }
`;

export const IconContainer = styled.div<{ $type: string }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background-color: ${(props) => {
        switch (props.$type) {
            case 'chat': return '#e0f2fe';
            case 'consultation': return '#fef3c7';
            case 'medical_record': return '#dcfce7';
            case 'material': return '#f3e8ff';
            default: return props.theme.colors.light;
        }
    }};
  color: ${(props) => {
        switch (props.$type) {
            case 'chat': return '#0369a1';
            case 'consultation': return '#b45309';
            case 'medical_record': return '#15803d';
            case 'material': return '#7e22ce';
            default: return props.theme.colors.primary;
        }
    }};
`;

export const NotificationContent = styled.div`
  flex: 1;
  min-width: 0;
`;

export const NotificationTitle = styled.div`
  font-weight: 600;
  font-size: 0.9rem;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 2px;
`;

export const NotificationMessage = styled.div`
  font-size: 0.8rem;
  color: ${(props) => props.theme.colors.gray};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
`;

export const NotificationTime = styled.div`
  font-size: 0.75rem;
  color: ${(props) => props.theme.colors.gray};
  margin-top: 4px;
`;

export const EmptyState = styled.div`
  padding: 40px 20px;
  text-align: center;
  color: ${(props) => props.theme.colors.gray};
  font-size: 0.9rem;
`;

export const Footer = styled.div`
  padding: 10px;
  text-align: center;
  border-top: 1px solid ${(props) => props.theme.colors.border};
  font-size: 0.85rem;
  color: ${(props) => props.theme.colors.primary};
  cursor: pointer;
  background-color: ${(props) => props.theme.colors.background};

  &:hover {
    background-color: ${(props) => props.theme.colors.light};
  }
`;
