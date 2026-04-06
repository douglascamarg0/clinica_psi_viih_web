import React from "react";
import styled from "styled-components";
import { Flag } from "lucide-react";
import { useTheme } from "styled-components";

const Container = styled.div`
  background: ${(props) => props.theme.colors.card};
  padding: 24px;
  border-radius: 16px;
  border: 1px solid ${(props) => props.theme.colors.border};
  height: 100%;
  display: flex;
  flex-direction: column;
`;

const Title = styled.h3`
  font-size: 1.1rem;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 24px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Timeline = styled.div`
  position: relative;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 24px;

  &::before {
    content: "";
    position: absolute;
    left: 7px;
    top: 5px;
    bottom: 0;
    width: 2px;
    background: ${(props) => props.theme.colors.border}80;
  }
`;

const TimelineItem = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Dot = styled.div<{ $active?: boolean }>`
  position: absolute;
  left: -20px;
  top: 4px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: ${(props) =>
    props.$active ? props.theme.colors.primary : props.theme.colors.card};
  border: 2px solid
    ${(props) =>
      props.$active ? props.theme.colors.primary : props.theme.colors.border};
  z-index: 1;
`;

const ItemTitle = styled.h4<{ $active?: boolean }>`
  font-size: 0.95rem;
  color: ${(props) =>
    props.$active ? props.theme.colors.text : props.theme.colors.gray};
  margin: 0;
  font-weight: 600;
`;

const ItemDesc = styled.p`
  font-size: 0.85rem;
  color: ${(props) => props.theme.colors.gray};
  margin: 0;
  opacity: 0.8;
`;

export const TherapyJourney = () => {
  const theme = useTheme();
  // Mock data based on simple session count logic
  const sessionCount = 6; // This should come from api

  return (
    <Container>
      <Title>
        <Flag size={20} color={theme.colors.primary} />
        Jornada Terapêutica
      </Title>
      <Timeline>
        <TimelineItem>
          <Dot $active={sessionCount >= 1} />
          <ItemTitle $active={sessionCount >= 1}>Início da Jornada</ItemTitle>
          <ItemDesc>Primeira sessão realizada</ItemDesc>
        </TimelineItem>

        <TimelineItem>
          <Dot $active={sessionCount >= 5} />
          <ItemTitle $active={sessionCount >= 5}>Primeiros Passos</ItemTitle>
          <ItemDesc>5 sessões completadas. Vínculo estabelecido.</ItemDesc>
        </TimelineItem>

        <TimelineItem>
          <Dot $active={sessionCount >= 10} />
          <ItemTitle $active={sessionCount >= 10}>Aprofundamento</ItemTitle>
          <ItemDesc>10 sessões. Trabalhando questões centrais.</ItemDesc>
        </TimelineItem>

        <TimelineItem>
          <Dot $active={sessionCount >= 20} />
          <ItemTitle $active={sessionCount >= 20}>Consolidação</ItemTitle>
          <ItemDesc>20 sessões. Mudanças consistentes.</ItemDesc>
        </TimelineItem>
      </Timeline>
    </Container>
  );
};
