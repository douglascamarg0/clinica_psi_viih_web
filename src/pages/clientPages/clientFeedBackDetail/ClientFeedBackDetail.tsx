// src/pages/ClientFeedback/ClientFeedbackDetail.tsx
import { useParams, Link } from "react-router-dom";
import { Button } from "../../../components/button/Button";
import { generatePDF } from "../../../utils/generatePDF";
import {
  Container,
  BackLink,
  Header,
  DetailCard,
  SessionHeader,
  SessionMeta,
  MetaItem,
  FeedbackTitle,
  FeedbackText,
  DownloadButton,
  SessionDate,
} from "./styles";
import { FileText, Calendar, Clock, MapPin } from "lucide-react";
import { theme } from "../../../styles/theme";

const mockFeedback = {
  id: 1,
  date: "2025-11-10",
  topic: "Ansiedade no Trabalho",
  duration: "50 min",
  type: "Online",
  fullFeedback: `Você mostrou grande abertura ao falar sobre os desafios no trabalho. 

Identificamos 3 gatilhos principais:
• Reuniões com chefe
• Prazos apertados  
• Feedback negativo

Excelente progresso na técnica de respiração 4-7-8.

**Tarefa para a semana:**
- Registrar 3 momentos de ansiedade
- Aplicar respiração 4-7-8 em cada um
- Anotar resultado

Próxima sessão: vamos aprofundar na reestruturação cognitiva.`,
};

export default function ClientFeedbackDetail() {
  const { id } = useParams();

  const handleDownload = () => {
    generatePDF(mockFeedback.fullFeedback, mockFeedback.date);
  };

  return (
    <Container>
      <BackLink to="/cliente/feedback">Voltar à lista</BackLink>

      <Header>
        <FileText size={40} color={theme.colors.primary} />
        <h1>Feedback da Sessão</h1>
      </Header>

      <DetailCard>
        <SessionHeader>
          <SessionDate>
            <Calendar size={20} />
            {new Date(mockFeedback.date).toLocaleDateString("pt-BR")}
          </SessionDate>
          <SessionMeta>
            <MetaItem>
              <Clock size={16} />
              {mockFeedback.duration}
            </MetaItem>
            <MetaItem>
              <MapPin size={16} />
              {mockFeedback.type}
            </MetaItem>
          </SessionMeta>
        </SessionHeader>

        <FeedbackTitle>{mockFeedback.topic}</FeedbackTitle>

        <FeedbackText>
          {mockFeedback.fullFeedback.split("\n").map((line, i) => (
            <p key={i} style={{ margin: i === 0 ? "0 0 16px" : "8px 0" }}>
              {line}
            </p>
          ))}
        </FeedbackText>

        <DownloadButton onClick={handleDownload} fullWidth>
          Baixar Feedback em PDF
        </DownloadButton>
      </DetailCard>
    </Container>
  );
}
