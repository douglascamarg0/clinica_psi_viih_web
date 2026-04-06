import React from "react";
import styled from "styled-components";
import { Calendar, CheckCircle, XCircle, Clock } from "lucide-react";
import { Consultation } from "../../../../services/consultations/consultations.service";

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
  justify-content: space-between;
  margin-bottom: 16px;
`;

const Title = styled.h3`
  font-size: 1rem;
  color: ${(props) => props.theme.colors.text};
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Count = styled.span`
  font-size: 0.85rem;
  color: ${(props) => props.theme.colors.gray};
  font-weight: normal;
`;

const Timeline = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 300px;
  overflow-y: auto;
`;

const TimelineItem = styled.div<{ $status: string }>`
  display: flex;
  gap: 12px;
  padding: 12px;
  border-radius: 8px;
  background: ${(props) => props.theme.colors.input};
  align-items: flex-start;
`;

const IconWrapper = styled.div<{ $status: string }>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${(props) =>
    props.$status === "completed"
      ? props.theme.isDark ? "rgba(16, 185, 129, 0.15)" : "#dcfce7"
      : props.$status === "canceled"
        ? props.theme.isDark ? "rgba(239, 68, 68, 0.15)" : "#fee2e2"
        : props.theme.isDark ? "rgba(59, 130, 246, 0.15)" : "#dbeafe"};
  color: ${(props) =>
    props.$status === "completed"
      ? props.theme.isDark ? "#34d399" : "#16a34a"
      : props.$status === "canceled"
        ? props.theme.isDark ? "#f87171" : "#ef4444"
        : props.theme.isDark ? "#60a5fa" : "#3b82f6"};
  flex-shrink: 0;
`;

const Content = styled.div`
  flex: 1;
`;

const DateText = styled.div`
  font-size: 0.9rem;
  color: ${(props) => props.theme.colors.text};
  font-weight: 500;
`;

const StatusText = styled.div<{ $status: string }>`
  font-size: 0.8rem;
  color: ${(props) =>
    props.$status === "completed"
      ? props.theme.isDark ? "#34d399" : "#16a34a"
      : props.$status === "canceled"
        ? props.theme.isDark ? "#f87171" : "#ef4444"
        : props.theme.isDark ? "#60a5fa" : "#3b82f6"};
`;

const Feedback = styled.div`
  font-size: 0.85rem;
  color: ${(props) => props.theme.colors.gray};
  margin-top: 4px;
  font-style: italic;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 20px;
  color: ${(props) => props.theme.colors.gray};
  font-size: 0.9rem;
`;

interface ConsultationTimelineProps {
  consultations: Consultation[];
}

export const ConsultationTimeline: React.FC<ConsultationTimelineProps> = ({
  consultations,
}) => {
  const sortedConsultations = [...consultations].sort(
    (a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime()
  );

  const recentConsultations = sortedConsultations.slice(0, 5);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR", {
      weekday: "short",
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "completed":
      case "finished":
        return "Concluída";
      case "canceled":
        return "Cancelada";
      case "scheduled":
        return "Agendada";
      default:
        return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
      case "finished":
        return <CheckCircle size={16} />;
      case "canceled":
        return <XCircle size={16} />;
      default:
        return <Clock size={16} />;
    }
  };

  return (
    <Card>
      <Header>
        <Title>
          <Calendar size={18} />
          Histórico de Consultas
          <Count>({consultations.length})</Count>
        </Title>
      </Header>

      {recentConsultations.length === 0 ? (
        <EmptyState>Nenhuma consulta encontrada</EmptyState>
      ) : (
        <Timeline>
          {recentConsultations.map((consultation) => (
            <TimelineItem key={consultation.id} $status={consultation.status}>
              <IconWrapper $status={consultation.status}>
                {getStatusIcon(consultation.status)}
              </IconWrapper>
              <Content>
                <DateText>{formatDate(consultation.scheduledAt)}</DateText>
                <StatusText $status={consultation.status}>
                  {getStatusLabel(consultation.status)}
                  {consultation.meetLink && " • Videochamada"}
                </StatusText>
                {consultation.feedBack && (
                  <Feedback>"{consultation.feedBack}"</Feedback>
                )}
              </Content>
            </TimelineItem>
          ))}
        </Timeline>
      )}
    </Card>
  );
};
