// src/pages/PsychologistDashboard/PsychologistDashboard.tsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Grid, DashboardCard } from "./styles";
import {
  Users,
  MessageCircle,
  Calendar,
  ClipboardList,
  CheckSquare,
} from "lucide-react";
import { useTheme } from "styled-components";
import { Button } from "../../../components/button/Button";
import consultationsService, {
  Consultation,
} from "../../../services/consultations/consultations.service";
import usersService from "../../../services/users/users.service";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { UserTour } from "../../../components/onboarding/UserTour";
import chatService from "../../../services/chat/chat.service";
import styled from "styled-components";

export default function PsychologistDashboard() {
  const navigate = useNavigate();
  const theme = useTheme();
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [patientsCount, setPatientsCount] = useState<number | null>(null);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [consultationsRes, patientsRes, unreadRes] = await Promise.all([
        consultationsService.findAll(),
        usersService.findByRole("pacient"),
        chatService.getUnreadCount(),
      ]);

      setUnreadCount(unreadRes || 0);

      if (consultationsRes.status && consultationsRes.data) {
        setConsultations(consultationsRes.data);
      }

      if (patientsRes.status && patientsRes.data) {
        setPatientsCount(patientsRes.data.length);
      }
    } catch (error) {
      console.error("Erro ao carregar dados do dashboard:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Count today's consultations
  const today = new Date().toLocaleDateString("pt-BR");
  const todayConsultationsCount = consultations.filter((c) => {
    if (!c.scheduledAt) return false;
    const date = new Date(c.scheduledAt).toLocaleDateString("pt-BR");
    return date === today;
  }).length;

  // Count finalized consultations
  const finalizedConsultationsCount = consultations.filter(
    (c) => c.status === "Finalizado",
  ).length;

  const handleTodayConsultationsClick = () => {
    navigate("/psicologa/consultas", { state: { filter: "today" } });
  };

  const handleFinalizedConsultationsClick = () => {
    navigate("/psicologa/consultas", { state: { filter: "Finalizado" } });
  };

  return (
    <div>
      <UserTour />
      <HeaderSection>
        <h1>Painel da Psicóloga</h1>
        <p>Bem-vinda de volta!</p>
      </HeaderSection>

      {/* Cards de Resumo */}
      <Grid>
        <DashboardCard>
          <Users size={32} color={theme.colors.primary} />
          <h3>Seus Pacientes</h3>
          {isLoading ? (
            <div style={{ margin: "8px 0" }}>
              <LoadingSpinner size="20px" />
            </div>
          ) : (
            <p>{patientsCount} pacientes ativos</p>
          )}
          <Link to="/psicologa/pacientes">
            <Button fullWidth>Ver Pacientes</Button>
          </Link>
        </DashboardCard>

        <DashboardCard>
          <MessageCircle size={32} color={theme.colors.secondary} />
          <h3>Mensagens</h3>
          {isLoading ? (
            <div style={{ margin: "8px 0" }}>
              <LoadingSpinner size="20px" />
            </div>
          ) : (
            <p>
              {unreadCount > 0
                ? `${unreadCount} novas mensagens`
                : "Nenhuma mensagem nova"}
            </p>
          )}
          <Link to="/psicologa/mensagens">
            <Button
              fullWidth
              variant={unreadCount > 0 ? "primary" : "secondary"}
            >
              Abrir Chat
            </Button>
          </Link>
        </DashboardCard>

        <DashboardCard>
          <ClipboardList size={32} color={theme.colors.accent} />
          <h3>Histórico</h3>
          {isLoading ? (
            <div style={{ margin: "8px 0" }}>
              <LoadingSpinner size="20px" />
            </div>
          ) : (
            <p>Todas as consultas</p>
          )}
          <Link to="/psicologa/consultas">
            <Button fullWidth variant="accent">
              Ver Lista
            </Button>
          </Link>
        </DashboardCard>

        <DashboardCard>
          <Calendar size={32} color={theme.colors.secondary} />
          <h3>Consultas do Dia</h3>
          {isLoading ? (
            <div style={{ margin: "8px 0" }}>
              <LoadingSpinner size="20px" />
            </div>
          ) : (
            <p>{todayConsultationsCount} agendadas</p>
          )}
          <Button
            fullWidth
            variant="secondary"
            onClick={handleTodayConsultationsClick}
          >
            Ver Lista
          </Button>
        </DashboardCard>

        <DashboardCard>
          <CheckSquare size={32} color={theme.colors.primary} />
          <h3>Consultas Finalizadas</h3>
          {isLoading ? (
            <div style={{ margin: "8px 0" }}>
              <LoadingSpinner size="20px" />
            </div>
          ) : (
            <p>{finalizedConsultationsCount} concluídas</p>
          )}
          <Button
            fullWidth
            variant="primary"
            onClick={handleFinalizedConsultationsClick}
          >
            Ver Lista
          </Button>
        </DashboardCard>

        {/* Consultas Pendentes de Feedback */}
        <DashboardCard>
          <ClipboardList size={32} color={theme.colors.accent} />
          <h3>Avaliações Pendentes</h3>
          {isLoading ? (
            <div style={{ margin: "8px 0" }}>
              <LoadingSpinner size="20px" />
            </div>
          ) : (
            <p>Consultas sem feedback enviado</p>
          )}
          <Button
            fullWidth
            variant="accent"
            onClick={() =>
              navigate("/psicologa/consultas", {
                state: { filter: "pending_feedback" },
              })
            }
          >
            Avaliar Agora
          </Button>
        </DashboardCard>

        {/* Forum Card */}
        <DashboardCard>
          <MessageCircle size={32} color={theme.colors.secondary} />
          <h3>Fórum de Dúvidas</h3>
          <p>Perguntas dos pacientes</p>
          <Link to="/psicologa/forum">
            <Button fullWidth variant="secondary">
              Acessar Fórum
            </Button>
          </Link>
        </DashboardCard>

        {/* Avaliações Card */}
        <DashboardCard>
          <ClipboardList size={32} color={theme.colors.primary} />
          <h3>Avaliações</h3>
          <p>Gerenciar avaliações personalizadas</p>
          <Link to="/psicologa/avaliacoes">
            <Button fullWidth>
              Gerenciar Avaliações
            </Button>
          </Link>
        </DashboardCard>
      </Grid>
    </div>
  );
}

const HeaderSection = styled.div`
  text-align: center;
  margin-bottom: 30px;
  color: ${(props) => props.theme.colors.text};
`;
