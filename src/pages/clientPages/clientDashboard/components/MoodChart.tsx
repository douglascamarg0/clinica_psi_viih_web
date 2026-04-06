import React, { useEffect, useState, useCallback } from "react";
import styled, { useTheme } from "styled-components";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import diaryService from "../../../../services/diary/diary.service";
import { LoadingSpinner } from "../../../../components/loading/LoadingSpinner";
import { useAuth } from "../../../../context/authContext/AuthContext";

const Container = styled.div`
  background: ${(props) => props.theme.colors.card};
  padding: 24px;
  border-radius: 16px;
  box-shadow: ${(props) => props.theme.shadow};
  border: 1px solid ${(props) => props.theme.colors.border};
  margin-top: 24px;
  height: 400px;
  display: flex;
  flex-direction: column;
`;

const Title = styled.h3`
  font-size: 1.1rem;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 24px;
  font-weight: 600;
`;

const EmptyState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: ${(props) => props.theme.colors.gray};
  font-size: 0.95rem;
`;

const moodMap: Record<string, number> = {
  "Muito Triste": 1,
  Triste: 2,
  Neutro: 3,
  Feliz: 4,
  "Muito Feliz": 5,
};

const reverseMoodMap: Record<number, string> = {
  1: "Muito Triste",
  2: "Triste",
  3: "Neutro",
  4: "Feliz",
  5: "Muito Feliz",
};

const CustomTooltip = ({ active, payload, label }: any) => {
  const theme = useTheme();
  if (active && payload && payload.length) {
    const moodValue = payload[0].value;
    const moodLabel = reverseMoodMap[moodValue] || "";
    return (
      <div
        style={{
          background: theme.colors.card,
          padding: "12px",
          border: `1px solid ${theme.colors.border}`,
          borderRadius: "8px",
          boxShadow: theme.shadow,
        }}
      >
        <p style={{ margin: 0, fontWeight: 600, color: theme.colors.text }}>
          {label}
        </p>
        <p style={{ margin: "4px 0 0", color: theme.colors.primary }}>
          Humor: <strong>{moodLabel}</strong>
        </p>
        {payload[0].payload.note && (
          <p
            style={{
              margin: "8px 0 0",
              fontSize: "0.85rem",
              color: theme.colors.gray,
              maxWidth: 200,
            }}
          >
            "{payload[0].payload.note}"
          </p>
        )}
      </div>
    );
  }
  return null;
};

interface MoodChartProps {
  patientId?: number;
}

export const MoodChart: React.FC<MoodChartProps> = ({ patientId }) => {
  const { user } = useAuth();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      const targetId = patientId || (user ? +user.id : null);
      if (!targetId) return;

      setLoading(true);
      const result = await diaryService.findByPatient(targetId);
      if (result.status && result.data) {
        const entries = result.data || [];
        // Transform data for chart
        // Sort by date ascending for the chart
        const chartData = entries
          .sort(
            (a: any, b: any) =>
              new Date(a.date).getTime() - new Date(b.date).getTime(),
          )
          .slice(-7) // Last 7 entries
          .map((entry: any) => ({
            date: new Date(entry.date).toLocaleDateString("pt-BR", {
              day: "2-digit",
              month: "2-digit",
            }),
            value: moodMap[entry.mood],
            mood: entry.mood,
            note: entry.note,
          }));

        setData(chartData);
      }
    } catch (error) {
      console.error("Error loading mood data:", error);
    } finally {
      setLoading(false);
    }
  }, [user, patientId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) return <LoadingSpinner />;

  if (data.length === 0) {
    return (
      <Container>
        <Title>Histórico de Humor (Últimos 7 dias)</Title>
        <EmptyState>Nenhum registro de humor nos últimos dias.</EmptyState>
      </Container>
    );
  }

  return (
    <Container>
      <Title>Histórico de Humor (Últimos 7 dias)</Title>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 5, right: 30, left: -20, bottom: 5 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#f1f5f9"
          />
          <XAxis
            dataKey="date"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748b", fontSize: 12 }}
            dy={10}
          />
          <YAxis
            domain={[1, 5]}
            ticks={[1, 2, 3, 4, 5]}
            axisLine={false}
            tickLine={false}
            tickFormatter={(value) => {
              if (value === 1) return "😞";
              if (value === 3) return "😐";
              if (value === 5) return "😄";
              return "";
            }}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{
              stroke: "#cbd5e1",
              strokeWidth: 1,
              strokeDasharray: "4 4",
            }}
          />
          <ReferenceLine y={3} stroke="#e2e8f0" strokeDasharray="3 3" />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#7c3aed"
            strokeWidth={3}
            dot={{ r: 6, fill: "#7c3aed", strokeWidth: 2, stroke: "#fff" }}
            activeDot={{ r: 8, fill: "#7c3aed" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Container>
  );
};
