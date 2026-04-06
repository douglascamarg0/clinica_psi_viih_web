import { Link, useLocation, useNavigate } from "react-router-dom";
import { Plus, Trash2 } from "lucide-react";
import { Container } from "./styles";
import { useEffect, useState, useCallback } from "react";
import { Textarea } from "../../../components/textArea/TextArea";
import { Button } from "../../../components/button/Button";
import { showAlert } from "../../../utils/sweetAlert";
import consultationsService, {
  Consultation,
} from "../../../services/consultations/consultations.service";
import recommendationsService, {
  UrlType,
} from "../../../services/recommendations/recommendations.service";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { BackButton } from "../../../components/backButton";

interface RecommendationInput {
  urlType: UrlType;
  urlLink: string;
  title: string;
  description: string;
}

export default function PsychologistFeedback() {
  const location = useLocation();
  const navigate = useNavigate();
  const [consultationId, setConsultationId] = useState<number | null>(null);
  const [consultation, setConsultation] = useState<Consultation | null>(null);
  const [feedback, setFeedback] = useState("");
  const [recommendations, setRecommendations] = useState<RecommendationInput[]>(
    [],
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadConsultation = useCallback(
    async (id: number) => {
      try {
        const result = await consultationsService.findOne(id);
        if (result.status && result.data) {
          setConsultation(result.data);
          setFeedback(result.data.feedBack || "");
        } else {
          showAlert.error(
            "Erro",
            "Não foi possível carregar os detalhes da consulta.",
          );
          navigate("/psicologa/consultas");
        }
      } catch (error) {
        console.error("Erro ao carregar consulta:", error);
      } finally {
        setLoading(false);
      }
    },
    [navigate],
  );

  useEffect(() => {
    const id = location.state?.consultationId;
    if (!id) {
      showAlert.error("Erro", "ID da consulta não encontrado.");
      navigate("/psicologa/consultas");
      return;
    }
    setConsultationId(id);
    loadConsultation(id);
  }, [location.state, navigate, loadConsultation]);

  const addRecommendation = () => {
    setRecommendations([
      ...recommendations,
      { urlType: UrlType.OTHERS, urlLink: "", title: "", description: "" },
    ]);
  };

  const removeRecommendation = (index: number) => {
    setRecommendations(recommendations.filter((_, i) => i !== index));
  };

  const updateRecommendation = (
    index: number,
    field: keyof RecommendationInput,
    value: string,
  ) => {
    const updated = [...recommendations];
    updated[index] = { ...updated[index], [field]: value };
    setRecommendations(updated);
  };

  const handleSendFeedback = async () => {
    if (!feedback.trim()) {
      showAlert.error("Aviso", "O campo de feedback não pode estar vazio.");
      return;
    }

    if (!consultationId) return;

    try {
      setSaving(true);

      // Save feedback
      const feedbackResult = await consultationsService.saveFeedback(
        consultationId,
        feedback,
      );
      if (!feedbackResult.status) {
        showAlert.error(
          "Erro",
          feedbackResult.message || "Erro ao salvar o feedback.",
        );
        return;
      }

      // Save recommendations if any
      const validRecommendations = recommendations.filter(
        (r) => r.urlLink.trim() !== "",
      );
      if (validRecommendations.length > 0) {
        await recommendationsService.createMultiple(
          consultationId,
          validRecommendations,
        );
      }

      showAlert.success(
        "Sucesso",
        "Feedback e recomendações cadastrados com sucesso!",
      );
      navigate("/psicologa/consultas");
    } catch (error) {
      console.error("Erro ao salvar feedback:", error);
      showAlert.error("Erro", "Falha na conexão com o servidor.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

  return (
    <Container>
      <BackButton />

      <div style={{ margin: "24px 0" }}>
        <h1>Cadastrar Feedback</h1>
        <p style={{ color: "#666", marginTop: "8px" }}>
          Paciente: <strong>{consultation?.patient?.name}</strong>
        </p>
        <p style={{ color: "#666" }}>
          Sessão realizada em:{" "}
          {consultation &&
            new Date(consultation.scheduledAt).toLocaleDateString("pt-BR")}{" "}
          às{" "}
          {consultation &&
            new Date(consultation.scheduledAt).toLocaleTimeString("pt-BR", {
              hour: "2-digit",
              minute: "2-digit",
            })}
        </p>
      </div>

      <Textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Escreva seu feedback detalhado sobre a sessão..."
        rows={10}
        disabled={saving}
      />

      <div style={{ marginTop: "32px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px",
          }}
        >
          <h3>Recomendações (Opcional)</h3>
          <Button
            variant="outline"
            onClick={addRecommendation}
            disabled={saving}
          >
            <Plus size={16} style={{ marginRight: "4px" }} /> Adicionar
            Recomendação
          </Button>
        </div>

        {recommendations.map((rec, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              gap: "12px",
              marginBottom: "12px",
              alignItems: "flex-start",
            }}
          >
            <select
              value={rec.urlType}
              onChange={(e) =>
                updateRecommendation(index, "urlType", e.target.value)
              }
              disabled={saving}
              style={{
                padding: "10px",
                borderRadius: "8px",
                border: "2px solid #eee",
                fontSize: "0.95rem",
              }}
            >
              <option value={UrlType.VIDEO}>Vídeo</option>
              <option value={UrlType.PDF}>PDF</option>
              <option value={UrlType.AUDIO}>Áudio</option>
              <option value={UrlType.DOC}>Documento</option>
              <option value={UrlType.BOOK}>Livro</option>
              <option value={UrlType.OTHERS}>Outros</option>
            </select>
            <input
              type="url"
              value={rec.urlLink}
              onChange={(e) =>
                updateRecommendation(index, "urlLink", e.target.value)
              }
              placeholder="Cole o link aqui..."
              disabled={saving}
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "8px",
                border: "2px solid #eee",
                fontSize: "0.95rem",
              }}
            />
            <Button
              variant="outline"
              onClick={() => removeRecommendation(index)}
              disabled={saving}
            >
              <Trash2 size={16} />
            </Button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "24px", display: "flex", gap: "12px" }}>
        <Button
          variant="outline"
          onClick={() => navigate("/psicologa/consultas")}
          disabled={saving}
        >
          Cancelar
        </Button>
        <Button
          style={{ flex: 1 }}
          onClick={handleSendFeedback}
          disabled={saving}
        >
          {saving ? "Salvando..." : "Salvar Feedback"}
        </Button>
      </div>
    </Container>
  );
}
