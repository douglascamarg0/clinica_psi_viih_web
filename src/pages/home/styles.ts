// src/pages/Home/styles.ts
import styled, { keyframes } from 'styled-components';

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

export const Hero = styled.header`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 40px 20px;
  position: relative;
  overflow: hidden;
  background: ${(props) => props.theme.isDark 
    ? `linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)`
    : `linear-gradient(135deg, ${props.theme.colors.primary} 0%, ${props.theme.colors.secondary} 100%)`
  };

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: ${(props) => props.theme.isDark 
      ? `radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.15) 0%, transparent 50%),
         radial-gradient(circle at 80% 20%, rgba(168, 85, 247, 0.1) 0%, transparent 40%),
         radial-gradient(circle at 40% 80%, rgba(236, 72, 153, 0.1) 0%, transparent 40%)`
      : `radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)`
    };
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 150px;
    background: linear-gradient(to top, ${(props) => props.theme.colors.background}, transparent);
    pointer-events: none;
  }

  @media (max-width: 768px) {
    padding: 60px 16px 40px;
    min-height: auto;
    padding-bottom: 80px;
  }
`;

export const ProfileImg = styled.div`
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: url(${require(`../../assets/image/logo.png`)}) center/cover;
  border: 4px solid ${(props) => props.theme.isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.9)'};
  margin: 0 auto 32px;
  box-shadow: ${(props) => props.theme.isDark 
    ? '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 60px rgba(99, 102, 241, 0.3)'
    : `${props.theme.shadow}, 0 0 40px rgba(255, 255, 255, 0.3)`
  };
  animation: ${float} 6s ease-in-out infinite;
  position: relative;
  z-index: 1;

  @media (max-width: 768px) {
    width: 140px;
    height: 140px;
  }
`;

export const Title = styled.h1`
  font-size: 3.5rem;
  font-weight: 700;
  margin: 0 0 12px;
  letter-spacing: -1px;
  color: ${(props) => props.theme.isDark ? '#f8fafc' : 'white'};
  text-shadow: ${(props) => props.theme.isDark ? 'none' : '0 2px 4px rgba(0, 0, 0, 0.1)'};
  position: relative;
  z-index: 1;
  animation: ${fadeIn} 0.8s ease-out;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

export const Subtitle = styled.p`
  font-size: 1.4rem;
  margin: 0 0 8px;
  font-weight: 500;
  color: ${(props) => props.theme.isDark ? '#94a3b8' : 'rgba(255, 255, 255, 0.95)'};
  position: relative;
  z-index: 1;
  animation: ${fadeIn} 0.8s ease-out 0.2s backwards;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

export const Tagline = styled.p`
  font-size: 1.2rem;
  margin: 0 0 40px;
  color: ${(props) => props.theme.isDark ? '#64748b' : 'rgba(255, 255, 255, 0.9)'};
  font-style: italic;
  position: relative;
  z-index: 1;
  animation: ${fadeIn} 0.8s ease-out 0.4s backwards;

  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 24px;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 32px;
  position: relative;
  z-index: 1;
  animation: ${fadeIn} 0.8s ease-out 0.6s backwards;

  & > * {
    min-width: 180px;
  }

  @media (max-width: 768px) {
    gap: 12px;
    
    & > * {
      min-width: 140px;
    }
  }
`;

export const Section = styled.section`
  padding: 100px 20px;
  max-width: 1200px;
  margin: 0 auto;
  color: ${(props) => props.theme.colors.text};
`;

export const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  margin: 0 0 16px;
  color: ${(props) => props.theme.colors.text};
  font-weight: 700;
  position: relative;
  
  &::after {
    content: '';
    display: block;
    width: 60px;
    height: 4px;
    background: ${(props) => props.theme.colors.primary};
    margin: 16px auto 0;
    border-radius: 2px;
  }

  @media (max-width: 768px) {
    font-size: 1.8rem;
  }
`;

export const AboutText = styled.p`
  text-align: center;
  max-width: 700px;
  margin: 0 auto 60px;
  font-size: 1.2rem;
  color: ${(props) => props.theme.colors.gray};
  line-height: 1.8;
`;

export const ExpertiseTitle = styled.h2`
  text-align: center;
  font-size: 2rem;
  margin: 80px 0 48px;
  color: ${(props) => props.theme.colors.text};
  font-weight: 600;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 28px;
  margin-top: 40px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

export const FeatureCard = styled.div`
  background: ${(props) => props.theme.colors.card};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 20px;
  padding: 36px 28px;
  text-align: center;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, ${(props) => props.theme.colors.primary}, ${(props) => props.theme.colors.secondary});
    transform: scaleX(0);
    transition: transform 0.4s ease;
  }

  &:hover {
    transform: translateY(-8px);
    box-shadow: ${(props) => props.theme.shadow};
    
    &::before {
      transform: scaleX(1);
    }
  }
`;

export const FeatureIcon = styled.div<{ $color: string }>`
  width: 72px;
  height: 72px;
  border-radius: 20px;
  background: ${(props) => props.$color}15;
  color: ${(props) => props.$color};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  transition: all 0.3s ease;

  ${FeatureCard}:hover & {
    transform: scale(1.1);
    background: ${(props) => props.$color}25;
  }
`;

export const FeatureTitle = styled.h3`
  font-size: 1.25rem;
  margin: 0 0 12px;
  color: ${(props) => props.theme.colors.text};
  font-weight: 600;
`;

export const FeatureDescription = styled.p`
  font-size: 1rem;
  color: ${(props) => props.theme.colors.gray};
  line-height: 1.6;
  margin: 0;
`;

export const StatsSection = styled.section`
  background: ${(props) => props.theme.isDark 
    ? 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)'
    : `linear-gradient(135deg, ${props.theme.colors.primary} 0%, ${props.theme.colors.secondary} 100%)`
  };
  padding: 80px 20px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: ${(props) => props.theme.isDark 
      ? `radial-gradient(circle at 30% 70%, rgba(99, 102, 241, 0.2) 0%, transparent 50%)`
      : `radial-gradient(circle at 30% 70%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)`
    };
  }
`;

export const StatsGrid = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
  position: relative;
  z-index: 1;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

export const StatItem = styled.div`
  text-align: center;
  color: ${(props) => props.theme.isDark ? '#f8fafc' : 'white'};
`;

export const StatNumber = styled.div`
  font-size: 3.5rem;
  font-weight: 700;
  line-height: 1;
  margin-bottom: 8px;
  color: ${(props) => props.theme.isDark ? '#f8fafc' : 'white'};
`;

export const StatLabel = styled.div`
  font-size: 1.1rem;
  opacity: 0.9;
`;

export const ContactSection = styled.section`
  padding: 100px 20px;
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
`;

export const ContactText = styled.p`
  font-size: 1.15rem;
  color: ${(props) => props.theme.colors.gray};
  line-height: 1.8;
  margin: 0;
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(100px); }
  to { opacity: 1; transform: translateX(0); }
`;

export const ForumSection = styled.section`
  padding: 100px 20px;
  max-width: 1200px;
  margin: 0 auto;
  color: ${(props) => props.theme.colors.text};
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 200px;
    height: 4px;
    background: linear-gradient(90deg, ${(props) => props.theme.colors.primary}, ${(props) => props.theme.colors.secondary});
    border-radius: 2px;
  }

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 400px;
    background: ${(props) => props.theme.isDark 
      ? 'radial-gradient(circle at 10% 50%, rgba(99, 102, 241, 0.08) 0%, transparent 50%), radial-gradient(circle at 90% 80%, rgba(236, 72, 153, 0.05) 0%, transparent 40%)'
      : 'radial-gradient(circle at 10% 50%, rgba(99, 102, 241, 0.05) 0%, transparent 50%)'
    };
    transform: translateY(-50%);
    pointer-events: none;
    z-index: 0;
  }
`;

export const ForumTitle = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  margin: 30px 0 16px;
  color: ${(props) => props.theme.colors.text};
  font-weight: 700;
  position: relative;

  @media (max-width: 768px) {
    font-size: 1.8rem;
  }
`;

export const ForumSubtitle = styled.p`
  text-align: center;
  font-size: 1.15rem;
  color: ${(props) => props.theme.colors.gray};
  margin: 0 0 50px;
`;

export const CarouselContainer = styled.div`
  position: relative;
  overflow: hidden;
  padding: 30px 40px;
  background: ${(props) => props.theme.isDark 
    ? 'rgba(30, 41, 59, 0.5)'
    : 'rgba(248, 250, 252, 0.5)'
  };
  border-radius: 24px;
  border: 1px solid ${(props) => props.theme.colors.border}40;
`;

export const CarouselTrack = styled.div<{ $translate: number }>`
  display: flex;
  gap: 24px;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  transform: translateX(${props => props.$translate}px);
`;

export const QuestionCard = styled.div`
  flex: 0 0 380px;
  background: ${(props) => props.theme.colors.card};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 20px;
  padding: 28px;
  position: relative;
  animation: ${slideIn} 0.5s ease-out;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 40px rgba(99, 102, 241, 0.15);
    border-color: ${(props) => props.theme.colors.primary}40;
  }

  @media (max-width: 768px) {
    flex: 0 0 300px;
  }
`;

export const QuestionLabel = styled.span`
  display: inline-block;
  background: linear-gradient(135deg, ${(props) => props.theme.colors.primary}20, ${(props) => props.theme.colors.secondary}20);
  color: ${(props) => props.theme.colors.primary};
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  margin-bottom: 16px;
  border: 1px solid ${(props) => props.theme.colors.primary}30;
`;

export const QuestionTitle = styled.h3`
  font-size: 1.2rem;
  margin: 0 0 16px;
  color: ${(props) => props.theme.colors.text};
  line-height: 1.4;
  font-weight: 600;
`;

export const AnswerSection = styled.div`
  background: ${(props) => props.theme.isDark 
    ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(139, 92, 246, 0.1) 100%)'
    : 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.05) 100%)'
  };
  border-radius: 14px;
  padding: 18px;
  margin-top: 16px;
  border-left: 4px solid ${(props) => props.theme.colors.primary};
  transition: all 0.3s ease;

  ${QuestionCard}:hover & {
    background: ${(props) => props.theme.isDark 
      ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.15) 100%)'
      : 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(139, 92, 246, 0.08) 100%)'
    };
  }
`;

export const AnswerLabel = styled.span`
  display: block;
  font-size: 0.75rem;
  color: ${(props) => props.theme.colors.secondary};
  font-weight: 700;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

export const AnswerText = styled.p`
  font-size: 0.95rem;
  color: ${(props) => props.theme.colors.text};
  line-height: 1.6;
  margin: 0;
`;

export const CarouselButton = styled.button<{ $direction: 'left' | 'right' }>`
  position: absolute;
  top: 50%;
  ${(props) => props.$direction === 'left' ? 'left: -20px;' : 'right: -20px;'}
  transform: translateY(-50%);
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${(props) => props.theme.colors.primary}, ${(props) => props.theme.colors.secondary});
  border: none;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  z-index: 10;
  box-shadow: 0 4px 15px ${(props) => props.theme.colors.primary}40;

  &:hover {
    transform: translateY(-50%) scale(1.1);
    box-shadow: 0 6px 25px ${(props) => props.theme.colors.primary}60;
  }

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
    transform: translateY(-50%);
    box-shadow: none;
    &:hover {
      transform: translateY(-50%);
    }
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

export const CarouselDots = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 32px;
`;

export const CarouselDot = styled.button<{ $active: boolean }>`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: none;
  background: ${(props) => props.$active 
    ? `linear-gradient(135deg, ${props.theme.colors.primary}, ${props.theme.colors.secondary})`
    : props.theme.colors.border
  };
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
  box-shadow: ${(props) => props.$active ? `0 2px 8px ${props.theme.colors.primary}60` : 'none'};

  &:hover {
    transform: scale(1.2);
    background: ${(props) => props.theme.colors.primary};
  }
`;

export const ViewAllLink = styled.div`
  text-align: center;
  margin-top: 40px;
`;

export const EmptyForumState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: ${(props) => props.theme.colors.gray};
  
  h3 {
    color: ${(props) => props.theme.colors.text};
    margin-bottom: 8px;
  }
`;
