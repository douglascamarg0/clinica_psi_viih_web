// src/pages/ClientFeedback/styles.ts
import styled from 'styled-components';
import { theme } from '../../../styles/theme';
import { Link } from 'react-router-dom';
import { Button } from '../../../components/button/Button';

export const Container = styled.div`
  max-width: 1000px;
  margin: 40px auto;
  padding: 20px;
`;

export const BackLink = styled(Link)`
  color: ${theme.colors.primary};
  font-size: 0.95rem;
  text-decoration: none;
  display: inline-block;
  margin-bottom: 16px;
  font-weight: 500;

  &:hover {
    text-decoration: underline;
  }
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

export const Title = styled.h1`
  font-size: 2.4rem;
  margin: 0 0 8px;
  color: ${theme.colors.text};
  font-weight: 700;
`;

export const FilterBar = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 32px;
  padding: 20px;
  background: ${theme.colors.light};
  border-radius: ${theme.radius};

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Label = styled.label`
  margin-bottom: 8px;
  font-weight: 600;
  color: ${theme.colors.text};
  font-size: 0.95rem;
`;

export const FeedbackGrid = styled.div`
  display: grid;
  gap: 24px;
`;

export const FeedbackCard = styled.div`
  background: white;
  padding: 24px;
  border-radius: ${theme.radius};
  box-shadow: ${theme.shadow};
  border-left: 4px solid ${theme.colors.primary};
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
  }
`;

export const SessionInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  flex-wrap: wrap;
  gap: 8px;
`;

export const SessionDate = styled.h3`
  margin: 0;
  font-size: 1.2rem;
  color: ${theme.colors.primary};
  font-weight: 600;
`;

export const SessionTopic = styled.h4`
  margin: 0 0 8px;
  font-size: 1.25rem;
  color: ${theme.colors.text};
  font-weight: 600;
`;

export const ViewButton = styled(Link)`
  margin-top: 16px;
  display: block;
  text-decoration: none;
`;

export const DetailCard = styled.div`
  background: white;
  padding: 40px;
  border-radius: ${theme.radius};
  box-shadow: ${theme.shadow};
  max-width: 800px;
  margin: 0 auto;
`;

export const SessionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid ${theme.colors.border};
`;

export const SessionMeta = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
`;

export const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.95rem;
  color: ${theme.colors.gray};
  font-weight: 500;

  svg {
    color: ${theme.colors.primary};
  }
`;

export const FeedbackTitle = styled.h2`
  margin: 0 0 24px;
  font-size: 1.8rem;
  color: ${theme.colors.text};
  font-weight: 600;
`;

export const FeedbackText = styled.div`
  margin-bottom: 32px;
  line-height: 1.7;
  color: ${theme.colors.text};
  white-space: pre-line;
  font-size: 1.05rem;

  p {
    margin: 12px 0;
  }

  strong {
    color: ${theme.colors.primary};
  }
`;

export const DownloadButton = styled(Button)`
  background: ${theme.colors.accent};
  font-weight: 600;

  &:hover {
    background: #8e24aa;
  }
`;

export const RecommendationsContainer = styled.div`
  max-width: 800px;
  margin: 32px auto 0;
`;