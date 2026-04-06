import { useState, useEffect, useCallback } from "react";
import styled, { useTheme } from "styled-components";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../../../components/button/Button";
import assessmentsService, {
  Assessment,
  AssessmentVinculation,
} from "../../../services/assessments/assessments.service";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { showAlert } from "../../../utils/sweetAlert";
import { BackButton as BackButtonComponent } from "../../../components/backButton";

const Container = styled.div`
  max-width: 800px;
  margin: 40px auto;
  padding: 0 20px;
`;

const Title = styled.h1`
  font-size: 1.8rem;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 12px;
`;

const Description = styled.p`
  color: ${(props) => props.theme.colors.gray};
  margin-bottom: 32px;
  line-height: 1.6;
`;

const QuestionCard = styled.div`
  background: ${(props) => props.theme.colors.card};
  border-radius: 12px;
  padding: 24px;
  box-shadow: ${(props) => props.theme.shadow};
  margin-bottom: 24px;
  border: 1px solid ${(props) => props.theme.colors.border};
`;

const QuestionText = styled.h3`
  font-size: 1.1rem;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 16px;
`;

const OptionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
`;

const TextInput = styled.textarea`
  width: 100%;
  min-height: 120px;
  padding: 12px;
  border: 2px solid ${(props) => props.theme.colors.border};
  border-radius: 8px;
  font-size: 1rem;
  background: ${(props) => props.theme.colors.input};
  color: ${(props) => props.theme.colors.text};
  resize: vertical;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
  }

  &::placeholder {
    color: ${(props) => props.theme.colors.gray};
  }
`;

const OptionButton = styled.button<{ selected: boolean }>`
  background: ${(props) => (props.selected ? props.theme.colors.primary + "20" : props.theme.colors.card)};
  border: 2px solid
    ${(props) => (props.selected ? props.theme.colors.primary : props.theme.colors.border)};
  color: ${(props) => (props.selected ? props.theme.colors.primary : props.theme.colors.text)};
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;

  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

export default function ClientAssessmentForm() {
  const theme = useTheme();
  const { id } = useParams();
  const navigate = useNavigate();
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [vinculation, setVinculation] = useState<AssessmentVinculation | null>(null);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState<Record<string, number | string | number[]>>({});
  const [submitting, setSubmitting] = useState(false);

  const loadAssessment = useCallback(async (assessmentId: number) => {
    try {
      setLoading(true);
      const [assessmentData, vinculationData] = await Promise.all([
        assessmentsService.getById(assessmentId),
        assessmentsService.getMyVinculationByAssessment(assessmentId),
      ]);
      console.log("Assessment data:", assessmentData);
      console.log("Questions:", assessmentData.questions);
      console.log("Vinculation:", vinculationData);
      setAssessment(assessmentData);
      setVinculation(vinculationData);
    } catch (error) {
      console.error("Erro ao carregar avaliação:", error);
      showAlert.error("Erro", "Não foi possível carregar a avaliação.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (id) loadAssessment(+id);
  }, [id, loadAssessment]);

  const handleSelectOption = (questionId: number, value: number, multiple?: boolean) => {
    setAnswers((prev) => {
      const key = `q${questionId}`;
      const current = prev[key];
      
      if (multiple) {
        const currentArray = Array.isArray(current) ? current : [];
        if (currentArray.includes(value)) {
          return { ...prev, [key]: currentArray.filter(v => v !== value) };
        } else {
          return { ...prev, [key]: [...currentArray, value] };
        }
      }
      
      return { ...prev, [key]: value };
    });
  };

  const isOptionSelected = (questionId: number, value: number): boolean => {
    const key = `q${questionId}`;
    const current = answers[key];
    if (Array.isArray(current)) {
      return current.includes(value);
    }
    return current === value;
  };

  const handleTextChange = (questionId: number, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [`q${questionId}`]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!assessment) return;

    const totalQuestions = (assessment.questions || []).length;
    let answeredQuestions = 0;
    
    for (const q of assessment.questions) {
      const key = `q${q.id}`;
      const answer = answers[key];
      if (q.multiple || q.type === 'multiple') {
        if (Array.isArray(answer) && answer.length > 0) answeredQuestions++;
      } else if (answer !== undefined && answer !== null && answer !== "") {
        answeredQuestions++;
      }
    }
    
    if (answeredQuestions < totalQuestions) {
      showAlert.warning(
        "Atenção",
        `Por favor, responda todas as perguntas. Você respondeu ${answeredQuestions} de ${totalQuestions}.`,
      );
      return;
    }

    setSubmitting(true);
    try {
      if (vinculation) {
        await assessmentsService.submitVinculation(vinculation.id, answers);
        showAlert.success("Sucesso", "Avaliação enviada com sucesso!");
      } else {
        await assessmentsService.submit(assessment!.id, answers);
        showAlert.success("Sucesso", "Avaliação enviada com sucesso!");
      }
      navigate("/cliente/avaliacoes");
    } catch (error) {
      console.error(error);
      showAlert.error("Erro", "Falha ao enviar avaliação.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage />;
  if (!assessment) return null;

  return (
    <Container>
      <BackButtonComponent onClick={() => navigate("/cliente/avaliacoes")}>
        Voltar
      </BackButtonComponent>

      <Title>{assessment.title}</Title>
      <Description>{assessment.description}</Description>

      {assessment.questions.map((q: any) => (
        <QuestionCard key={q.id}>
          <QuestionText>
            {q.id}. {q.text}
          </QuestionText>
          
          {q.type === 'text' || q.type === 'textarea' || !q.options ? (
            <TextInput
              placeholder="Digite sua resposta aqui..."
              value={(answers[`q${q.id}`] as string) || ""}
              onChange={(e) => handleTextChange(q.id, e.target.value)}
            />
          ) : (
            <OptionsGrid>
              {(q.options || []).map((opt: any, index: number) => {
                const value = opt.value ?? opt.score ?? index;
                const label = opt.label ?? opt.text ?? opt;
                const isMultiple = q.multiple || q.type === 'multiple';
                return (
                  <OptionButton
                    key={value}
                    selected={isOptionSelected(q.id, value)}
                    onClick={() => handleSelectOption(q.id, value, isMultiple)}
                  >
                    {isMultiple && isOptionSelected(q.id, value) && <span style={{ marginRight: 6 }}>✓</span>}
                    {label}
                  </OptionButton>
                );
              })}
            </OptionsGrid>
          )}
        </QuestionCard>
      ))}

      <div style={{ marginTop: 40, textAlign: "center" }}>
        <Button
          onClick={handleSubmit}
          disabled={submitting}
          style={{ minWidth: 200 }}
        >
          {submitting ? "Enviando..." : "Enviar Respostas"}
        </Button>
      </div>
    </Container>
  );
}
