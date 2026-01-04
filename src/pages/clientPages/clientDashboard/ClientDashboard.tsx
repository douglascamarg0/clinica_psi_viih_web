// src/pages/ClientDashboard/ClientDashboard.tsx
import { Link } from "react-router-dom";

import {
  Calendar,
  MessageCircle,
  FileText,
  Video,
  BookOpen,
  Heart,
} from "lucide-react";
import {
  Container,
  Header,
  WelcomeTitle,
  Subtitle,
  Grid,
  ActionCard,
  IconWrapper,
  CardTitle,
  CardDescription,
  ButtonGroup,
} from "./styles";
import { theme } from "../../../styles/theme";
import { useAuth } from "../../../context/authContext/AuthContext";
import { Button } from "../../../components/button/Button";

export default function ClientDashboard() {
  const { user } = useAuth();

  return (
    <Container>
      <Header>
        <WelcomeTitle>Bem-vinda, {user?.name.split(" ")[0]}!</WelcomeTitle>
        <Subtitle>Gerencie sua jornada de bem-estar com facilidade</Subtitle>
      </Header>

      <Grid>
        {/* Consultas */}
        <ActionCard>
          <IconWrapper color={theme.colors.primary}>
            <Calendar size={32} />
          </IconWrapper>
          <CardTitle>Minhas Consultas</CardTitle>
          <CardDescription>
            Acesse seu histórico, reagende ou marque novas sessões online ou
            presenciais.
          </CardDescription>
          <ButtonGroup>
            <Link to="/cliente/consultas">
              <Button fullWidth>Ver Consultas</Button>
            </Link>
            <Link to="/cliente/agendar">
              <Button fullWidth variant="outline">
                Agendar Nova
              </Button>
            </Link>
          </ButtonGroup>
        </ActionCard>

        {/* Feedbacks */}
        <ActionCard>
          <IconWrapper color={theme.colors.secondary}>
            <FileText size={32} />
          </IconWrapper>
          <CardTitle>Feedbacks da Psicóloga</CardTitle>
          <CardDescription>
            Leia os relatórios detalhados e baixe em PDF para acompanhamento.
          </CardDescription>
          <ButtonGroup>
            <Link to="/cliente/feedback">
              <Button fullWidth variant="secondary">
                Ver Feedbacks
              </Button>
            </Link>
          </ButtonGroup>
        </ActionCard>

        {/* Chat */}
        <ActionCard>
          <IconWrapper color={theme.colors.accent}>
            <MessageCircle size={32} />
          </IconWrapper>
          <CardTitle>Chat com a Psicóloga</CardTitle>
          <CardDescription>
            Envie mensagens rápidas entre sessões. Respostas em até 24h.
          </CardDescription>
          <ButtonGroup>
            <Link to="/cliente/chat/1">
              <Button fullWidth variant="accent">
                Abrir Chat
              </Button>
            </Link>
          </ButtonGroup>
        </ActionCard>

        {/* Videoconferência */}
        <ActionCard>
          <IconWrapper color="#9C27B0">
            <Video size={32} />
          </IconWrapper>
          <CardTitle>Videoconferência</CardTitle>
          <CardDescription>
            Entre na sala virtual com um clique. Teste câmera e microfone antes.
          </CardDescription>
          <ButtonGroup>
            <Link to="/videochamada/1">
              <Button fullWidth style={{ background: "#9C27B0" }}>
                Entrar na Sala
              </Button>
            </Link>
          </ButtonGroup>
        </ActionCard>

        {/* Diário de Humor */}
        <ActionCard>
          <IconWrapper color="#FF9800">
            <Heart size={32} />
          </IconWrapper>
          <CardTitle>Diário de Humor</CardTitle>
          <CardDescription>
            Registre como se sente diariamente. Acompanhe seu progresso.
          </CardDescription>
          <ButtonGroup>
            <Link to="/cliente/diario">
              <Button fullWidth style={{ background: "#FF9800" }}>
                Abrir Diário
              </Button>
            </Link>
          </ButtonGroup>
        </ActionCard>

        {/* Materiais */}
        <ActionCard>
          <IconWrapper color="#795548">
            <BookOpen size={32} />
          </IconWrapper>
          <CardTitle>Materiais e Exercícios</CardTitle>
          <CardDescription>
            PDFs, áudios de relaxamento e exercícios para fazer em casa.
          </CardDescription>
          <ButtonGroup>
            <Link to="/cliente/materiais">
              <Button fullWidth style={{ background: "#795548" }}>
                Acessar Biblioteca
              </Button>
            </Link>
          </ButtonGroup>
        </ActionCard>
      </Grid>
    </Container>
  );
}
