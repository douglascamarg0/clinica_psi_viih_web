// src/pages/Home/styles.ts
import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const Hero = styled.header`
  background: linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary});
  color: white;
  text-align: center;
  padding: 140px 20px 120px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0, 0, 0, 0.05);
    pointer-events: none;
  }
`;

export const ProfileImg = styled.div`
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: url(${require(`../../assets/image/logo.png`)}) center/cover;
  border: 10px solid rgba(255, 255, 255, 0.9);
  margin: 0 auto 28px;
  box-shadow: ${theme.shadow}, 0 0 40px rgba(255, 255, 255, 0.3);
  transition: transform 0.4s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

export const Title = styled.h1`
  font-size: 3.2rem;
  font-weight: 700;
  margin: 0 0 16px;
  letter-spacing: -0.5px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

export const Subtitle = styled.p`
  font-size: 1.35rem;
  margin: 0 0 8px;
  font-weight: 500;
  opacity: 0.95;
`;

export const Tagline = styled.p`
  font-size: 1.15rem;
  margin: 0 0 36px;
  opacity: 0.9;
  font-style: italic;
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 32px;

  & > * {
    min-width: 200px;
  }
`;

export const Section = styled.section`
  padding: 90px 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

export const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2.4rem;
  margin: 0 0 20px;
  color: ${theme.colors.text};
  font-weight: 600;
`;

export const AboutText = styled.p`
  text-align: center;
  max-width: 800px;
  margin: 0 auto 50px;
  font-size: 1.15rem;
  color: ${theme.colors.gray};
  line-height: 1.7;
`;

export const ExpertiseTitle = styled.h2`
  text-align: center;
  font-size: 2.2rem;
  margin: 0 0 48px;
  color: ${theme.colors.text};
  font-weight: 600;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 28px;
  margin-top: 40px;
`;