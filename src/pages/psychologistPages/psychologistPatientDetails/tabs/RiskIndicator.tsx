import React from "react";
import styled from "styled-components";
import { AlertTriangle, AlertCircle, CheckCircle, Clock } from "lucide-react";
import { RiskAnalysis } from "./clinicalMapTypes";

const Card = styled.div`
  background: ${(props) => props.theme.colors.card};
  padding: 20px;
  border-radius: 16px;
  box-shadow: ${(props) => props.theme.shadow};
  border: 1px solid ${(props) => props.theme.colors.border};
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
`;

const Title = styled.h3`
  font-size: 1rem;
  color: ${(props) => props.theme.colors.text};
  margin: 0;
`;

const LevelBadge = styled.div<{ $level: "low" | "medium" | "high" }>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 600;
  background: ${(props) =>
    props.$level === "high"
      ? props.theme.isDark ? "rgba(239, 68, 68, 0.15)" : "#fee2e2"
      : props.$level === "medium"
        ? props.theme.isDark ? "rgba(245, 158, 11, 0.15)" : "#fef3c7"
        : props.theme.isDark ? "rgba(16, 185, 129, 0.15)" : "#dcfce7"};
  color: ${(props) =>
    props.$level === "high"
      ? props.theme.isDark ? "#f87171" : "#ef4444"
      : props.$level === "medium"
        ? props.theme.isDark ? "#fbbf24" : "#d97706"
        : props.theme.isDark ? "#34d399" : "#16a34a"};
`;

const FactorsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Factor = styled.li`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  color: ${(props) => props.theme.colors.gray};
`;

const LastUpdated = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.8rem;
  color: ${(props) => props.theme.colors.gray};
  margin-top: 12px;
`;

interface RiskIndicatorProps {
  analysis: RiskAnalysis;
}

export const RiskIndicator: React.FC<RiskIndicatorProps> = ({ analysis }) => {
  const getLevelLabel = () => {
    switch (analysis.level) {
      case "high":
        return "Alto";
      case "medium":
        return "Médio";
      default:
        return "Baixo";
    }
  };

  const getLevelIcon = () => {
    switch (analysis.level) {
      case "high":
        return <AlertTriangle size={16} />;
      case "medium":
        return <AlertCircle size={16} />;
      default:
        return <CheckCircle size={16} />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Card>
      <Header>
        <Title>Análise de Risco</Title>
        <LevelBadge $level={analysis.level}>
          {getLevelIcon()}
          {getLevelLabel()}
        </LevelBadge>
      </Header>

      <FactorsList>
        {analysis.factors.map((factor, index) => (
          <Factor key={index}>
            <span>•</span>
            {factor}
          </Factor>
        ))}
      </FactorsList>

      <LastUpdated>
        <Clock size={12} />
        Atualizado em: {formatDate(analysis.lastUpdated)}
      </LastUpdated>
    </Card>
  );
};
