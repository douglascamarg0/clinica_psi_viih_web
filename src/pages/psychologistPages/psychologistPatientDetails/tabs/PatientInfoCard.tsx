import React from "react";
import styled from "styled-components";
import { User, Calendar, Activity, Clock, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { User as UserType } from "../../../../services/auth/auth.service";
import { PatientSettings } from "../../../../services/patients/patients.service";
import { ClinicalStats } from "./clinicalMapTypes";

const Card = styled.div`
  background: ${(props) => props.theme.colors.card};
  padding: 24px;
  border-radius: 16px;
  box-shadow: ${(props) => props.theme.shadow};
  display: flex;
  gap: 24px;
  border: 1px solid ${(props) => props.theme.colors.border};
`;

const Avatar = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: ${(props) => props.theme.colors.input};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => props.theme.colors.gray};
  flex-shrink: 0;
`;

const Content = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 12px;
`;

const Name = styled.h2`
  font-size: 1.5rem;
  color: ${(props) => props.theme.colors.text};
  margin: 0;
`;

const StatusBadge = styled.span<{ $active: boolean }>`
  background: ${(props) => props.$active 
    ? props.theme.isDark ? "rgba(16, 185, 129, 0.15)" : "#dcfce7"
    : props.theme.isDark ? "rgba(107, 114, 128, 0.15)" : "#f3f4f6"};
  color: ${(props) => props.$active 
    ? props.theme.isDark ? "#34d399" : "#16a34a"
    : props.theme.colors.gray};
  padding: 4px 12px;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 600;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
`;

const StatItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${(props) => props.theme.colors.gray};
  font-size: 0.9rem;
`;

const MoodIndicator = styled.div<{ $trend: string }>`
  display: flex;
  align-items: center;
  gap: 4px;
  color: ${(props) => props.$trend === "improving" 
    ? props.theme.isDark ? "#34d399" : "#16a34a"
    : props.$trend === "declining"
      ? props.theme.isDark ? "#f87171" : "#ef4444"
      : props.theme.colors.gray};
`;

interface PatientInfoCardProps {
  patient: UserType;
  patientSettings: PatientSettings | null;
  stats: ClinicalStats;
}

export const PatientInfoCard: React.FC<PatientInfoCardProps> = ({
  patient,
  patientSettings,
  stats,
}) => {
  const isActive = stats.completedConsultations > 0;

  const getTrendIcon = () => {
    switch (stats.moodTrend) {
      case "improving":
        return <TrendingUp size={16} />;
      case "declining":
        return <TrendingDown size={16} />;
      default:
        return <Minus size={16} />;
    }
  };

  const getTrendLabel = () => {
    switch (stats.moodTrend) {
      case "improving":
        return "Melhorando";
      case "declining":
        return "Piorando";
      default:
        return "Estável";
    }
  };

  return (
    <Card>
      <Avatar>
        <User size={40} />
      </Avatar>
      <Content>
        <Header>
          <div>
            <Name>{patient.name}</Name>
            <StatusBadge $active={isActive}>
              {isActive ? "Em tratamento" : "Novo paciente"}
            </StatusBadge>
          </div>
        </Header>

        <StatsGrid>
          <StatItem>
            <Clock size={16} />
            {stats.daysInTreatment} dias em tratamento
          </StatItem>
          <StatItem>
            <Calendar size={16} />
            {stats.completedConsultations} consultas concluídas
          </StatItem>
          <StatItem>
            <Activity size={16} />
            Humor médio: {stats.averageMood}/5
          </StatItem>
          <MoodIndicator $trend={stats.moodTrend}>
            {getTrendIcon()}
            Tendência: {getTrendLabel()}
          </MoodIndicator>
        </StatsGrid>
      </Content>
    </Card>
  );
};
