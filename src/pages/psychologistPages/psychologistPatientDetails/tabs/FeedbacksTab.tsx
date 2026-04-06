import { useState, useEffect } from "react";
import styled, { useTheme } from "styled-components";
import { MessageSquare, Calendar, Clock, FileText, Video, File, Image, Music, Book, Link2, Filter } from "lucide-react";
import recommendationsService, { Recommendation } from "../../../../services/recommendations/recommendations.service";
import consultationsService from "../../../../services/consultations/consultations.service";
import { LoadingSpinner } from "../../../../components/loading/LoadingSpinner";
import { Button } from "../../../../components/button/Button";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FiltersRow = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  align-items: center;
  padding: 16px;
  background: ${(props) => props.theme.colors.card};
  border-radius: 12px;
  border: 1px solid ${(props) => props.theme.colors.border};
`;

const FilterLabel = styled.span`
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
  font-size: 0.9rem;
`;

const DateInput = styled.input`
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => props.theme.colors.input};
  color: ${(props) => props.theme.colors.text};
  font-size: 0.9rem;

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

const Select = styled.select`
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => props.theme.colors.input};
  color: ${(props) => props.theme.colors.text};
  font-size: 0.9rem;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

const FeedbackCard = styled.div`
  background: ${(props) => props.theme.colors.card};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const FeedbackHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ConsultationInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  color: ${(props) => props.theme.colors.gray};
  font-size: 0.9rem;
`;

const FeedbackContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FeedbackTitle = styled.h4`
  margin: 0;
  color: ${(props) => props.theme.colors.text};
  font-size: 1rem;
`;

const FeedbackDescription = styled.p`
  margin: 0;
  color: ${(props) => props.theme.colors.gray};
  font-size: 0.9rem;
  line-height: 1.5;
`;

const FeedbackLink = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${(props) => props.theme.colors.primary};
  text-decoration: none;
  font-size: 0.9rem;
  padding: 8px 12px;
  background: ${(props) => props.theme.colors.input};
  border-radius: 8px;
  width: fit-content;

  &:hover {
    text-decoration: underline;
  }
`;

const UrlTypeIcon = ({ type }: { type: string }) => {
  switch (type) {
    case "VIDEO": return <Video size={16} />;
    case "DOC": return <File size={16} />;
    case "PDF": return <File size={16} />;
    case "AUDIO": return <Music size={16} />;
    case "BOOK": return <Book size={16} />;
    default: return <Link2 size={16} />;
  }
};

const EmptyState = styled.div`
  text-align: center;
  padding: 40px;
  color: ${(props) => props.theme.colors.gray};
`;

interface FeedbackWithConsultation extends Recommendation {
  consultationDate?: string;
}

interface FeedbacksTabProps {
  patientId: number;
}

export const FeedbacksTab: React.FC<FeedbacksTabProps> = ({ patientId }) => {
  const theme = useTheme();
  const [feedbacks, setFeedbacks] = useState<FeedbackWithConsultation[]>([]);
  const [consultations, setConsultations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [consultationFilter, setConsultationFilter] = useState("all");

  useEffect(() => {
    loadData();
  }, [patientId]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [feedbacksRes, consultationsRes] = await Promise.all([
        recommendationsService.findByPatient(patientId),
        consultationsService.findByPatient(patientId)
      ]);

      if (feedbacksRes.status && feedbacksRes.data) {
        const consultationsMap = new Map();
        if (consultationsRes.status && consultationsRes.data) {
          consultationsRes.data.forEach((c: any) => consultationsMap.set(c.id, c));
          setConsultations(consultationsRes.data);
        }

        const feedbacksWithConsultation = feedbacksRes.data.map((f: Recommendation) => ({
          ...f,
          consultationDate: consultationsMap.get(f.idConsultation)?.scheduledAt
        }));

        setFeedbacks(feedbacksWithConsultation);
      }
    } catch (error) {
      console.error("Error loading feedbacks", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredFeedbacks = feedbacks.filter(f => {
    if (startDate && f.createdAt < startDate) return false;
    if (endDate && f.createdAt > endDate) return false;
    if (consultationFilter !== "all" && f.idConsultation !== Number(consultationFilter)) return false;
    return true;
  });

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Container>
      <FiltersRow>
        <FilterLabel><Filter size={16} /> Filtrar:</FilterLabel>
        
        <DateInput 
          type="date" 
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          placeholder="Data inicial"
        />
        
        <DateInput 
          type="date" 
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          placeholder="Data final"
        />

        <Select 
          value={consultationFilter}
          onChange={(e) => setConsultationFilter(e.target.value)}
        >
          <option value="all">Todas as consultas</option>
          {consultations.map(c => (
            <option key={c.id} value={c.id}>
              {new Date(c.scheduledAt).toLocaleDateString("pt-BR")}
            </option>
          ))}
        </Select>

        <Button 
          variant="secondary" 
          onClick={() => {
            setStartDate("");
            setEndDate("");
            setConsultationFilter("all");
          }}
        >
          Limpar
        </Button>
      </FiltersRow>

      {filteredFeedbacks.length === 0 ? (
        <EmptyState>
          <MessageSquare size={48} style={{ opacity: 0.3, marginBottom: 16 }} />
          <h3>Nenhum feedback encontrado</h3>
          <p>Não há recomendações/feedbacks para os filtros selecionados.</p>
        </EmptyState>
      ) : (
        filteredFeedbacks.map(feedback => (
          <FeedbackCard key={feedback.id}>
            <FeedbackHeader>
              <ConsultationInfo>
                <Calendar size={16} />
                <span>
                  Consulta de {feedback.consultationDate 
                    ? new Date(feedback.consultationDate).toLocaleDateString("pt-BR")
                    : "Data não disponível"}
                </span>
                <Clock size={14} />
                <span>
                  {new Date(feedback.createdAt).toLocaleTimeString("pt-BR", { 
                    hour: "2-digit", 
                    minute: "2-digit" 
                  })}
                </span>
              </ConsultationInfo>
            </FeedbackHeader>

            <FeedbackContent>
              {feedback.title && (
                <FeedbackTitle>
                  <FileText size={16} style={{ display: "inline", marginRight: 8 }} />
                  {feedback.title}
                </FeedbackTitle>
              )}
              
              {feedback.description && (
                <FeedbackDescription>{feedback.description}</FeedbackDescription>
              )}
              
              {feedback.urlLink && (
                <FeedbackLink 
                  href={feedback.urlLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <UrlTypeIcon type={feedback.urlType} />
                  Acessar Material
                </FeedbackLink>
              )}
            </FeedbackContent>
          </FeedbackCard>
        ))
      )}
    </Container>
  );
};
