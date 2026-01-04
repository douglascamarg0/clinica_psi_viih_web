// src/pages/ClientFeedback/ClientFeedbackList.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../../components/button/Button";
import { Input } from "../../../components/input/Input";
import {
  Container,
  Header,
  BackLink,
  Title,
  FilterBar,
  FilterGroup,
  Label,
  FeedbackGrid,
  FeedbackCard,
  SessionInfo,
  SessionDate,
  SessionTopic,
  ViewButton,
} from "./styles";

const mockFeedbacks = [
  {
    id: 1,
    date: "2025-11-10",
    topic: "Ansiedade no Trabalho",
    summary:
      "Avanço na identificação de gatilhos. Prática de respiração 4-7-8 recomendada.",
    fullFeedback:
      "Você mostrou grande abertura ao falar sobre os desafios no trabalho. Identificamos 3 gatilhos principais: reuniões com chefe, prazos apertados e feedback negativo. Excelente progresso na técnica de respiração 4-7-8. Tarefa: registrar 3 momentos de ansiedade na semana.",
    duration: "50 min",
    type: "Online",
  },
  {
    id: 2,
    date: "2025-10-28",
    topic: "Relacionamentos",
    summary:
      'Melhora na comunicação assertiva. Exercício de "eu sinto" praticado.',
    fullFeedback:
      'Ótimo uso da técnica "eu sinto" em situações reais. Redução de 60% nas discussões com parceiro. Continuar com o diário de interações. Próximo passo: estabelecer limites saudáveis.',
    duration: "50 min",
    type: "Online",
  },
  {
    id: 3,
    date: "2025-10-15",
    topic: "Autoestima",
    summary:
      "Início do trabalho com crenças limitantes. Lista de conquistas criada.",
    fullFeedback:
      "Primeira sessão focada em autoimagem. Identificamos 5 crenças negativas sobre capacidade. Criamos lista com 10 conquistas reais. Tarefa semanal: repetir 3 afirmações positivas diariamente.",
    duration: "50 min",
    type: "Presencial",
  },
];

export default function ClientFeedbackList() {
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const filtered = mockFeedbacks.filter((fb) => {
    const matchesSearch =
      fb.topic.toLowerCase().includes(search.toLowerCase()) ||
      fb.summary.toLowerCase().includes(search.toLowerCase());
    const matchesDate = !dateFilter || fb.date === dateFilter;
    return matchesSearch && matchesDate;
  });

  return (
    <Container>
      <BackLink to="/cliente">Voltar ao Dashboard</BackLink>
      <Header>
        <Title>Feedback das Consultas</Title>
        <p>Acompanhe o progresso das suas sessões com a Dra. Vitória</p>
      </Header>

      <FilterBar>
        <FilterGroup>
          <Label>Buscar por assunto</Label>
          <Input
            placeholder="Ex: ansiedade, relacionamentos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </FilterGroup>

        <FilterGroup>
          <Label>Data da sessão</Label>
          <Input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />
        </FilterGroup>
      </FilterBar>

      <FeedbackGrid>
        {filtered.map((fb) => (
          <FeedbackCard key={fb.id}>
            <SessionInfo>
              <SessionDate>
                {new Date(fb.date).toLocaleDateString("pt-BR")}
              </SessionDate>
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  fontSize: "0.85rem",
                  color: "#666",
                }}
              >
                <span>{fb.duration}</span>
                <span>•</span>
                <span>{fb.type}</span>
              </div>
            </SessionInfo>

            <SessionTopic>{fb.topic}</SessionTopic>
            <p style={{ margin: "12px 0", color: "#555", lineHeight: "1.5" }}>
              {fb.summary}
            </p>

            <ViewButton to={`/cliente/feedback/${fb.id}`}>
              <Button fullWidth variant="outline">
                Ver Detalhes
              </Button>
            </ViewButton>
          </FeedbackCard>
        ))}
      </FeedbackGrid>
    </Container>
  );
}
