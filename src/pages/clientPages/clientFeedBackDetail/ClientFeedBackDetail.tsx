import { useNavigate, useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { generatePDF } from "../../../utils/generatePDF";
import {
  Container,
  Header,
  DetailCard,
  SessionHeader,
  SessionMeta,
  MetaItem,
  FeedbackTitle,
  FeedbackText,
  DownloadButton,
  SessionDate,
  RecommendationsContainer,
} from "./styles";
import {
  FileText,
  Calendar,
  Clock,
  MapPin,
  FileVideo,
  FileAudio,
  Book,
  ExternalLink,
} from "lucide-react";
import { theme } from "../../../styles/theme";
import consultationsService, {
  Consultation,
} from "../../../services/consultations/consultations.service";
import recommendationsService, {
  Recommendation,
} from "../../../services/recommendations/recommendations.service";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { showAlert } from "../../../utils/sweetAlert";
import { BackButton } from "../../../components/backButton";

export default function ClientFeedbackDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const [consultation, setConsultation] = useState<Consultation | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = location.state?.consultationId;
    if (!id) {
      showAlert.error("Erro", "Detalhes da consulta não encontrados.");
      navigate("/cliente/feedback");
      return;
    }
    loadConsultation(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state, navigate]);

  const loadConsultation = async (id: number) => {
    try {
      setLoading(true);
      const [consultationResult, recsResult] = await Promise.all([
        consultationsService.findOne(id),
        recommendationsService.findByConsultation(id),
      ]);

      if (consultationResult.status && consultationResult.data) {
        setConsultation(consultationResult.data);
      } else {
        showAlert.error("Erro", "Não foi possível carregar o feedback.");
        navigate("/cliente/feedback");
      }

      if (recsResult.status && recsResult.data) {
        setRecommendations(recsResult.data);
      }
    } catch (error) {
      console.error("Erro ao carregar consulta:", error);
      showAlert.error("Erro", "Erro ao carregar o feedback.");
      navigate("/cliente/feedback");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (consultation && consultation.feedBack) {
      generatePDF(consultation.feedBack, consultation.scheduledAt);
    }
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case "video":
        return <FileVideo size={20} color={theme.colors.primary} />;
      case "pdf":
        return <FileText size={20} color={theme.colors.primary} />;
      case "audio":
        return <FileAudio size={20} color={theme.colors.primary} />;
      case "book":
        return <Book size={20} color={theme.colors.primary} />;
      default:
        return <ExternalLink size={20} color={theme.colors.primary} />;
    }
  };

  if (loading) {
    return (
      <Container>
        <LoadingSpinner fullPage />
      </Container>
    );
  }

  if (!consultation || !consultation.feedBack) {
    return (
      <Container>
        <div style={{ marginBottom: "20px" }}>
          <BackButton text="Voltar à lista" to="/cliente/feedback" />
        </div>
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <h2>Feedback não encontrado.</h2>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div style={{ marginBottom: "20px" }}>
        <BackButton text="Voltar à lista" to="/cliente/feedback" />
      </div>

      <Header>
        <div>
          <h1 style={{ margin: 0 }}>Feedback da Sessão</h1>
          <SessionDate>
            {new Date(consultation.scheduledAt).toLocaleDateString("pt-BR")}
          </SessionDate>
        </div>
        <DownloadButton onClick={handleDownload}>
          <FileText size={18} />
          Baixar PDF
        </DownloadButton>
      </Header>

      <DetailCard>
        <SessionHeader>
          <h2>Informações da Sessão</h2>
        </SessionHeader>

        <SessionMeta>
          <MetaItem>
            <Calendar size={18} color={theme.colors.primary} />
            <div>
              <strong>Data</strong>
              <span>
                {new Date(consultation.scheduledAt).toLocaleDateString("pt-BR")}
              </span>
            </div>
          </MetaItem>

          <MetaItem>
            <Clock size={18} color={theme.colors.primary} />
            <div>
              <strong>Horário</strong>
              <span>
                {new Date(consultation.scheduledAt).toLocaleTimeString(
                  "pt-BR",
                  {
                    hour: "2-digit",
                    minute: "2-digit",
                  },
                )}
              </span>
            </div>
          </MetaItem>

          <MetaItem>
            <MapPin size={18} color={theme.colors.primary} />
            <div>
              <strong>Modalidade</strong>
              <span>Online</span>
            </div>
          </MetaItem>
        </SessionMeta>

        <FeedbackTitle>Feedback da Psicóloga</FeedbackTitle>
        <FeedbackText>{consultation.feedBack}</FeedbackText>
      </DetailCard>

      {recommendations.length > 0 && (
        <RecommendationsContainer>
          <div>
            {recommendations.map((rec) => (
              <div
                key={rec.id}
                style={{
                  marginTop: "16px",
                  padding: "20px",
                  border: "1px solid #eee",
                  borderRadius: "12px",
                  backgroundColor: "#fafafa",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "center",
                    marginBottom: "12px",
                  }}
                >
                  {getIconForType(rec.urlType)}
                  <span
                    style={{
                      fontWeight: "600",
                      textTransform: "uppercase",
                      fontSize: "0.9rem",
                    }}
                  >
                    {rec.urlType}
                  </span>
                </div>

                {/* Título e Descrição */}
                {rec.title && (
                  <h3
                    style={{
                      margin: "0 0 4px",
                      fontSize: "1.1rem",
                      color: theme.colors.text,
                    }}
                  >
                    {rec.title}
                  </h3>
                )}
                {rec.description && (
                  <p
                    style={{
                      margin: "0 0 12px",
                      color: theme.colors.gray,
                      fontSize: "0.95rem",
                    }}
                  >
                    {rec.description}
                  </p>
                )}

                <a
                  href={rec.urlLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: theme.colors.primary,
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    marginBottom: "12px",
                    wordBreak: "break-all",
                  }}
                >
                  <ExternalLink size={16} />
                  {rec.urlLink}
                </a>

                {rec.urlType === "pdf" && (
                  <iframe
                    src={rec.urlLink}
                    width="100%"
                    height="500px"
                    style={{
                      marginTop: "12px",
                      border: "1px solid #ddd",
                      borderRadius: "8px",
                    }}
                    title="PDF Viewer"
                  />
                )}

                {rec.urlType === "video" && rec.urlLink.includes("youtube") && (
                  <iframe
                    src={rec.urlLink.replace("watch?v=", "embed/")}
                    width="100%"
                    height="400px"
                    style={{ marginTop: "12px", borderRadius: "8px" }}
                    title="YouTube Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                )}

                {rec.urlType === "audio" && (
                  <audio controls style={{ width: "100%", marginTop: "12px" }}>
                    <source src={rec.urlLink} />
                    Seu navegador não suporta o elemento de áudio.
                  </audio>
                )}
              </div>
            ))}
          </div>
        </RecommendationsContainer>
      )}
    </Container>
  );
}
