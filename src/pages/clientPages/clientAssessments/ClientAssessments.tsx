import { useState, useEffect } from "react";
import styled, { useTheme } from "styled-components";
import { Link } from "react-router-dom";
import { ArrowRight, ClipboardList, CheckCircle, Clock } from "lucide-react";
import { Button } from "../../../components/button/Button";
import assessmentsService, {
  AssessmentVinculation,
} from "../../../services/assessments/assessments.service";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { BackButton } from "../../../components/backButton";

const Container = styled.div`
  max-width: 900px;
  margin: 40px auto;
  padding: 0 20px;
`;

const Header = styled.div`
  margin-bottom: 32px;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2rem;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 8px;
`;

const Subtitle = styled.p`
  color: ${(props) => props.theme.colors.gray};
  font-size: 1.1rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
`;

const Card = styled.div`
  background: ${(props) => props.theme.colors.card};
  border-radius: 16px;
  padding: 24px;
  box-shadow: ${(props) => props.theme.shadow};
  border: 1px solid ${(props) => props.theme.colors.border};
  display: flex;
  flex-direction: column;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-4px);
  }
`;

const IconWrapper = styled.div`
  width: 56px;
  height: 56px;
  background: ${(props) => props.theme.colors.primary}20;
  color: ${(props) => props.theme.colors.primary};
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
`;

const CardTitle = styled.h3`
  font-size: 1.25rem;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 8px;
`;

const CardDescription = styled.p`
  color: ${(props) => props.theme.colors.gray};
  font-size: 0.95rem;
  line-height: 1.5;
  margin-bottom: 24px;
  flex-grow: 1;
`;

const StatusBadge = styled.span<{ $completed: boolean }>`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  font-weight: 500;
  color: ${(props) => props.$completed ? '#10b981' : '#f59e0b'};
  margin-bottom: 12px;
`;

export default function ClientAssessments() {
  const theme = useTheme();
  const [vinculations, setVinculations] = useState<AssessmentVinculation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAssessments();
  }, []);

  const loadAssessments = async () => {
    try {
      setLoading(true);
      console.log("Loading my vinculations...");
      const data = await assessmentsService.getMyVinculations();
      console.log("My vinculations:", data);
      setVinculations(data);
    } catch (error) {
      console.error("Erro ao carregar avaliações:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage />;

  return (
    <Container>
      <BackButton />
      <Header>
        <Title>Avaliações Clínicas</Title>
        <Subtitle>
          Responda aos questionários para acompanhar seu progresso.
        </Subtitle>
      </Header>

      <Grid>
        {vinculations.map((vinculation) => (
          <Card key={vinculation.id}>
            <StatusBadge $completed={vinculation.status === 'completed'}>
              {vinculation.status === 'completed' ? (
                <>
                  <CheckCircle size={16} />
                  Concluída
                </>
              ) : (
                <>
                  <Clock size={16} />
                  Pendente
                </>
              )}
            </StatusBadge>
            <IconWrapper>
              <ClipboardList size={28} />
            </IconWrapper>
            <CardTitle>{vinculation.assessment?.title}</CardTitle>
            <CardDescription>{vinculation.assessment?.description}</CardDescription>
            {vinculation.status === 'pending' ? (
              <Link to={`/cliente/avaliacoes/${vinculation.assessmentId}`}>
                <Button fullWidth>
                  Responder <ArrowRight size={18} style={{ marginLeft: 8 }} />
                </Button>
              </Link>
            ) : (
              <Button fullWidth variant="secondary" disabled>
                Concluída
              </Button>
            )}
          </Card>
        ))}
        {vinculations.length === 0 && (
          <div
            style={{
              gridColumn: "1/-1",
              textAlign: "center",
              color: theme.colors.gray,
              padding: "40px",
            }}
          >
            Nenhuma avaliação vinculada no momento.
          </div>
        )}
      </Grid>
    </Container>
  );
}
