// src/pages/ClientFeedback/ClientFeedbackList.tsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "../../../components/button/Button";
import { Input } from "../../../components/input/Input";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import consultationsService, {
  Consultation,
} from "../../../services/consultations/consultations.service";
import {
  Container,
  Header,
  Title,
  FilterBar,
  FilterGroup,
  Label,
  FeedbackGrid,
  FeedbackCard,
  SessionInfo,
  SessionDate,
  SessionTopic,
} from "./styles";
import { showAlert } from "../../../utils/sweetAlert";
import { BackButton } from "../../../components/backButton";

export default function ClientFeedbackList() {
  const navigate = useNavigate();
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConsultations();
  }, []);

  const loadConsultations = async () => {
    try {
      setLoading(true);
      const result = await consultationsService.findAll();
      if (result.status && result.data) {
        // Only show finalized consultations that HAVE feedback
        const finalized = result.data.filter(
          (c) => c.status === "Finalizado" && c.feedBack,
        );
        setConsultations(finalized);
      }
    } catch (error) {
      console.error("Erro ao carregar feedbacks:", error);
      showAlert.error("Erro", "Não foi possível carregar seus feedbacks.");
    } finally {
      setLoading(false);
    }
  };

  const filtered = consultations.filter((c) => {
    const scheduledDate = new Date(c.scheduledAt).toISOString().split("T")[0];
    const matchesDate = !dateFilter || scheduledDate === dateFilter;
    return matchesDate;
  });

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

return (
    <Container>
      <BackButton />
      <Header>
        <Title>Feedback das Consultas</Title>
        <p>Acompanhe o progresso das suas sessões com a Dra. Vitória</p>
      </Header>

      <FilterBar>
        <FilterGroup>
          <Label>Buscar no feedback</Label>
          <Input
            placeholder="Ex: ansiedade, exercícios..."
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
        {filtered.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "40px",
              backgroundColor: "white",
              borderRadius: "12px",
            }}
          >
            <p>Nenhum feedback encontrado.</p>
          </div>
        ) : (
          filtered.map((c) => (
            <FeedbackCard key={c.id}>
              <SessionInfo>
                <SessionDate>
                  {new Date(c.scheduledAt).toLocaleDateString("pt-BR")}
                </SessionDate>
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    fontSize: "0.85rem",
                    color: "#666",
                  }}
                >
                  <span>
                    {new Date(c.scheduledAt).toLocaleTimeString("pt-BR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                  <span>•</span>
                  <span>Online</span>
                </div>
              </SessionInfo>

              <SessionTopic>Sessão de Psicoterapia</SessionTopic>

              <div
                onClick={() =>
                  navigate("/cliente/feedback-detalhe", {
                    state: { consultationId: c.id },
                  })
                }
                style={{ cursor: "pointer", marginTop: "16px" }}
              >
                <Button fullWidth variant="outline">
                  Ver Feedback Completo
                </Button>
              </div>
            </FeedbackCard>
          ))
        )}
      </FeedbackGrid>
    </Container>
  );
}
