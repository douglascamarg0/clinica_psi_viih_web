import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Target, CheckCircle, Clock, Circle } from "lucide-react";
import { Goal } from "../../../../services/goals/goals.service";
import { useAuth } from "../../../../context/authContext/AuthContext";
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
  margin-bottom: 20px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const GoalList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  flex-grow: 1;
`;

const GoalItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border}80;

  &:last-child {
    border-bottom: none;
  }
`;

const StatusIcon = styled.div<{ status: string }>`
  color: ${(props) =>
    props.status === "Completed"
      ? props.theme.colors.success
      : props.status === "In Progress"
        ? props.theme.colors.primary
        : props.theme.colors.gray};
  margin-top: 2px;
`;

const Content = styled.div`
  flex-grow: 1;
`;

const GoalTitle = styled.h4`
  font-size: 0.95rem;
  color: ${(props) => props.theme.colors.text};
  margin: 0;
  font-weight: 500;
`;

const ProgressBar = styled.div`
  height: 6px;
  background: ${(props) => props.theme.colors.input};
  border-radius: 3px;
  margin-top: 8px;
  overflow: hidden;
`;

const ProgressFill = styled.div<{ progress: number }>`
  height: 100%;
  background: ${(props) => props.theme.colors.primary};
  width: ${(props) => props.progress}%;
  transition: width 0.5s ease;
`;

interface GoalsWidgetProps {
  patientId?: number;
}

export const GoalsWidget: React.FC<GoalsWidgetProps> = ({ patientId }) => {
  const { user } = useAuth();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();

  useEffect(() => {
    loadGoals();
  }, [user, patientId]);

  const loadGoals = async () => {
    try {
      const targetId = patientId || (user ? +user.id : null);
      if (!targetId) return;

      // Mocking data for now if API fails or is empty, to demonstrate UI
      // In real scenario: const data = await goalsService.getMyGoals(targetId);
      // simulating fetch
      const mockGoals: Goal[] = [
        {
          id: 1,
          title: "Reduzir ansiedade social",
          description: "",
          status: "In Progress",
          progress: 60,
          createdAt: "",
        },
        {
          id: 2,
          title: "Melhorar qualidade do sono",
          description: "",
          status: "In Progress",
          progress: 30,
          createdAt: "",
        },
        {
          id: 3,
          title: "Praticar exercícios físicos",
          description: "",
          status: "Completed",
          progress: 100,
          createdAt: "",
        },
      ];
      setGoals(mockGoals);
      // Uncomment when backend is fully connected with data
      // const data = await goalsService.getMyGoals(targetId);
      // setGoals(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Carregando...</div>;

  return (
    <Container>
      <Title>
        <Target size={20} color={theme.colors.primary} />
        Metas Terapêuticas
      </Title>
      <GoalList>
        {goals.map((goal) => (
          <GoalItem key={goal.id}>
            <StatusIcon status={goal.status}>
              {goal.status === "Completed" ? (
                <CheckCircle size={18} />
              ) : goal.status === "In Progress" ? (
                <Clock size={18} />
              ) : (
                <Circle size={18} />
              )}
            </StatusIcon>
            <Content>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <GoalTitle>{goal.title}</GoalTitle>
                <span style={{ fontSize: "0.8rem", color: theme.colors.gray }}>
                  {goal.progress}%
                </span>
              </div>
              <ProgressBar>
                <ProgressFill progress={goal.progress} />
              </ProgressBar>
            </Content>
          </GoalItem>
        ))}
      </GoalList>
    </Container>
  );
};
