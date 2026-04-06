import React from "react";
import styled, { useTheme } from "styled-components";
import { useAuth } from "../../../context/authContext/AuthContext";
import {
  MessageSquare,
  Calendar,
  FileText,
  BookOpen,
  ClipboardList,
  Shield,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../../../components/button/Button";
import { Card } from "../../../components/card/Card";
import { MoodChart } from "./components/MoodChart";
import { GoalsWidget } from "./components/GoalsWidget";
import { TherapyJourney } from "./components/TherapyJourney";
import { UserTour } from "../../../components/onboarding/UserTour";
import psychologistsPatientsService from "../../../services/psychologistsPatients/psychologistsPatients.service";
import { useEffect, useState } from "react";

const DashboardContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const WelcomeSection = styled.div`
  margin-bottom: 40px;
`;

const WelcomeTitle = styled.h1`
  font-size: 2rem;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 8px;

  span {
    color: ${(props) => props.theme.colors.primary};
  }
`;

const WelcomeSubtitle = styled.p`
  color: ${(props) => props.theme.colors.gray};
  font-size: 1.1rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
`;

const ActionCard = styled(Card)`
  height: 100%;
`;

const IconWrapper = styled.div<{ color?: string }>`
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background-color: ${(props) =>
    props.color ? `${props.color}15` : props.theme.colors.primary + "15"};
  color: ${(props) => props.color || props.theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
`;

const CardTitle = styled.h3`
  font-size: 1.25rem;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 12px;
  font-weight: 600;
`;

const CardDescription = styled.p`
  color: ${(props) => props.theme.colors.gray};
  margin-bottom: 24px;
  line-height: 1.5;
  flex-grow: 1;
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: auto;
`;

export default function ClientDashboard() {
  const { user } = useAuth();
  const theme = useTheme();
  const [psychologistId, setPsychologistId] = useState<number | null>(null);

  useEffect(() => {
    if (user) {
      psychologistsPatientsService
        .findByPatient(Number(user.id))
        .then((response) => {
          if (response.data && response.data.length > 0) {
            setPsychologistId(response.data[0].psychologist.id);
          }
        })
        .catch((err) => console.error("Error fetching psychologist:", err));
    }
  }, [user]);

  return (
    <DashboardContainer>
      <UserTour />
      <WelcomeSection>
        <WelcomeTitle>
          Olá, <span>{user?.name.split(" ")[0]}</span> 👋
        </WelcomeTitle>
        <WelcomeSubtitle>
          Bem-vinda ao seu espaço de cuidado. O que gostaria de fazer hoje?
        </WelcomeSubtitle>
      </WelcomeSection>

      <Grid>
        {/* Agendamentos */}
        <ActionCard>
          <IconWrapper color="#7c3aed">
            <Calendar size={32} />
          </IconWrapper>
          <CardTitle>Consultas Agendadas</CardTitle>
          <CardDescription>
            Veja suas próximas sessões, histórico de consultas e faça novos
            agendamentos.
          </CardDescription>
          <ButtonGroup>
            <Link to="/cliente/consultas">
              <Button variant="outline" fullWidth>
                Ver Histórico
              </Button>
            </Link>
          </ButtonGroup>
        </ActionCard>

        {/* Diário */}
        <ActionCard>
          <IconWrapper color="#f59e0b">
            <BookOpen size={32} />
          </IconWrapper>
          <CardTitle>Diário de Emoções</CardTitle>
          <CardDescription>
            Registre como você está se sentindo hoje. Acompanhar suas emoções é
            parte do processo.
          </CardDescription>
          <ButtonGroup>
            <Link to="/cliente/diario">
              <Button fullWidth style={{ background: "#f59e0b" }}>
                Escrever no Diário
              </Button>
            </Link>
          </ButtonGroup>
        </ActionCard>

        {/* Materiais */}
        <ActionCard>
          <IconWrapper color="#10b981">
            <FileText size={32} />
          </IconWrapper>
          <CardTitle>Materiais e Leituras</CardTitle>
          <CardDescription>
            Acesse conteúdos selecionados pela psicóloga especialmente para
            você.
          </CardDescription>
          <ButtonGroup>
            <Link to="/cliente/materiais">
              <Button variant="outline" fullWidth>
                Acessar Biblioteca
              </Button>
            </Link>
          </ButtonGroup>
        </ActionCard>

        {/* Chat */}
        <ActionCard>
          <IconWrapper color="#3b82f6">
            <MessageSquare size={32} />
          </IconWrapper>
          <CardTitle>Mensagens</CardTitle>
          <CardDescription>
            Converse diretamente com sua psicóloga em um ambiente seguro e
            privado.
          </CardDescription>
          <ButtonGroup>
            <Link to="/cliente/chat" state={{ psychologistId: psychologistId }}>
              <Button variant="outline" fullWidth disabled={!psychologistId}>
                Abrir Chat
              </Button>
            </Link>
            <Link to="/cliente/mensagens">
              <Button fullWidth>Novas Mensagens</Button>
            </Link>
          </ButtonGroup>
        </ActionCard>

        {/* Avalilações */}
        <ActionCard>
          <IconWrapper color="#E91E63">
            <ClipboardList size={32} />
          </IconWrapper>
          <CardTitle>Avaliações e Testes</CardTitle>
          <CardDescription>
            Responda a questionários (GAD-7, PHQ-9) solicitados pela psicóloga.
          </CardDescription>
          <ButtonGroup>
            <Link to="/cliente/avaliacoes">
              <Button fullWidth style={{ background: "#E91E63" }}>
                Ver Avaliações
              </Button>
            </Link>
          </ButtonGroup>
        </ActionCard>

        {/* Privacidade */}
        <ActionCard>
          <IconWrapper color="#607d8b">
            <Shield size={32} />
          </IconWrapper>
          <CardTitle>Meus Dados e Privacidade</CardTitle>
          <CardDescription>
            Gerencie seus dados pessoais, exporte informações (LGPD) e controle
            sua conta.
          </CardDescription>
          <ButtonGroup>
            <Link to="/cliente/privacidade">
              <Button variant="outline" fullWidth>
                Gerenciar Privacidade
              </Button>
            </Link>
          </ButtonGroup>
        </ActionCard>
      </Grid>

      {/* Painel de Evolução */}
      <h2
        style={{
          fontSize: "1.5rem",
          color: theme.colors.text,
          marginTop: 40,
          marginBottom: 24,
          fontWeight: 600,
        }}
      >
        Sua Evolução
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: 24,
          paddingBottom: 40,
        }}
      >
        <MoodChart />
        <GoalsWidget />
        <TherapyJourney />
      </div>
    </DashboardContainer>
  );
}
