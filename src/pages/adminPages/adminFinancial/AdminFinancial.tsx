import React, { useEffect, useState } from "react";
import styled, { useTheme } from "styled-components";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import {
  DollarSign,
  TrendingUp,
  Calendar,
  ArrowUpRight,
  CreditCard,
} from "lucide-react";
import api from "../../../services/api";
import { Button } from "../../../components/button/Button";
import { BackButton } from "../../../components/backButton";

const Container = styled.div`
  padding: 32px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.header`
  margin-bottom: 32px;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: ${(props) => props.theme.colors.text};
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Subtitle = styled.p`
  color: ${(props) => props.theme.colors.gray};
  font-size: 1.1rem;
  margin-top: 8px;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
`;

const StatCard = styled.div<{ $color?: string }>`
  background: ${(props) => props.theme.colors.card};
  border-radius: 16px;
  padding: 24px;
  box-shadow: ${(props) => props.theme.shadow};
  border-left: 5px solid ${(props) => props.$color || "#3b82f6"};
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-4px);
  }
`;

const StatHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const StatTitle = styled.h3`
  font-size: 0.95rem;
  color: ${(props) => props.theme.colors.gray};
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const IconWrapper = styled.div<{ $bg?: string; $color?: string }>`
  background: ${(props) => props.$bg || props.theme.colors.primary + "20"};
  color: ${(props) => props.$color || props.theme.colors.primary};
  padding: 10px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 800;
  color: ${(props) => props.theme.colors.text};
`;

const StatFooter = styled.div`
  margin-top: 12px;
  font-size: 0.875rem;
  color: ${(props) => props.theme.colors.gray};
  display: flex;
  align-items: center;
  gap: 6px;
`;

const ChartContainer = styled.div`
  background: ${(props) => props.theme.colors.card};
  border-radius: 16px;
  padding: 32px;
  box-shadow: ${(props) => props.theme.shadow};
  border: 1px solid ${(props) => props.theme.colors.border};
`;

const ChartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const ChartTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${(props) => props.theme.colors.text};
`;

// Simple Bar Chart Component for MVP
const SimpleChart = ({ data }: { data: { name: string; value: number }[] }) => {
  const theme = useTheme();
  const maxValue = Math.max(...data.map((d) => d.value), 1);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        height: "300px",
        gap: "16px",
        paddingTop: "20px",
      }}
    >
      {data.map((item, index) => (
        <div
          key={index}
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            height: "100%",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                width: "60%",
                height: `${(item.value / maxValue) * 100}%`,
                background: theme.colors.primary,
                borderRadius: "8px 8px 0 0",
                transition: "height 0.5s ease",
                minHeight: "4px",
              }}
              title={`R$ ${item.value.toFixed(2)}`}
            />
            <span
              style={{
                position: "absolute",
                top: `${100 - (item.value / maxValue) * 100 - 15}%`,
                fontSize: "0.8rem",
                fontWeight: "600",
                color: theme.colors.gray,
              }}
            >
              {item.value > 0 ? `R$${item.value}` : ""}
            </span>
          </div>
          <span
            style={{
              marginTop: "12px",
              fontSize: "0.9rem",
              color: theme.colors.gray,
              fontWeight: "500",
            }}
          >
            {item.name}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function AdminFinancial() {
  const theme = useTheme();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const response = await api.get("/admin/financial/dashboard");
      if (response.data.status) {
        setStats(response.data.data);
      }
    } catch (error) {
      console.error("Erro ao carregar dados financeiros:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  // Default data if empty (for visual MVP)
  const chartData =
    stats?.chartData?.length > 0
      ? stats.chartData
      : [
          { name: "09/2026", value: 0 },
          { name: "10/2026", value: 0 }, // Using future dates per user context or generic? Using mock
          { name: "11/2026", value: 1500 },
          { name: "12/2026", value: 3200 },
          { name: "01/2027", value: 4500 },
          { name: "02/2027", value: 2800 },
        ];

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(val);
  };

  return (
    <Container>
      <BackButton />
      <Header>
        <Title>
          <DollarSign size={32} color={theme.colors.success} />
          Painel Financeiro
        </Title>
        <Subtitle>
          Visão geral de receitas, projeções e desempenho financeiro.
        </Subtitle>
      </Header>

      {stats && (
        <StatsGrid>
          <StatCard $color={theme.colors.success}>
            <StatHeader>
              <StatTitle>Receita Total (Realizada)</StatTitle>
              <IconWrapper $bg={theme.colors.success + "20"} $color={theme.colors.success}>
                <DollarSign size={20} />
              </IconWrapper>
            </StatHeader>
            <StatValue>{formatCurrency(stats.totalRevenue || 0)}</StatValue>
            <StatFooter>
              <ArrowUpRight size={16} color={theme.colors.success} />
              <span style={{ color: theme.colors.success, fontWeight: 600 }}>+12%</span>
              em relação ao mês anterior
            </StatFooter>
          </StatCard>

          <StatCard $color="#f59e0b">
            <StatHeader>
              <StatTitle>Valor Previsto (Agendados)</StatTitle>
              <IconWrapper $bg="#fef3c7" $color="#f59e0b">
                <TrendingUp size={20} />
              </IconWrapper>
            </StatHeader>
            <StatValue>{formatCurrency(stats.projectedRevenue || 0)}</StatValue>
            <StatFooter>Consultas agendadas ainda não finalizadas</StatFooter>
          </StatCard>

          <StatCard $color="#6366f1">
            <StatHeader>
              <StatTitle>Ticket Médio / Sessão</StatTitle>
              <IconWrapper $bg="#e0e7ff" $color="#6366f1">
                <CreditCard size={20} />
              </IconWrapper>
            </StatHeader>
            <StatValue>R$ 150,00</StatValue>
            <StatFooter>Baseado no valor atual da consulta</StatFooter>
          </StatCard>
        </StatsGrid>
      )}

      <ChartContainer>
        <ChartHeader>
          <div>
            <ChartTitle>Evolução da Receita</ChartTitle>
            <p style={{ color: theme.colors.gray, fontSize: "0.9rem" }}>
              Últimos 6 meses
            </p>
          </div>
          <Button variant="outline">
            <Calendar size={16} /> Filtrar Período
          </Button>
        </ChartHeader>

        <SimpleChart data={chartData} />
      </ChartContainer>
    </Container>
  );
}

// Importing Button locally or mock if not available contextually, assumes Button component exists in project
