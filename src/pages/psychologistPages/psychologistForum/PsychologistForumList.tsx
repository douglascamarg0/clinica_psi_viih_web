// src/pages/psychologistPages/psychologistForum/PsychologistForumList.tsx
import { useState, useEffect } from "react";
import styled, { useTheme } from "styled-components";
import { BackButton } from "../../../components/backButton";
import {
  FilterBar,
  FilterGroup,
  Label,
  SearchInput,
  StatusSelect,
  QuestionList,
  QuestionCard,
  QuestionHeader,
  QuestionText,
  QuestionDate,
  AnswerBox,
  Pagination,
  PageButton,
} from "../../forum/forumQuestions/styles";

import { Button } from "../../../components/button/Button";
import {
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalClose,
  TextArea,
} from "../../clientPages/clientDiary/styles"; // Reusing modal styles
import { MessageCircle, Send } from "lucide-react";
import forumService, {
  ForumQuestion,
} from "../../../services/forum/forum.service";
import { showAlert } from "../../../utils/sweetAlert";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

const ITEMS_PER_PAGE = 5;

const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 8px;
  color: ${(props) => props.theme.colors.text};
`;

const Subtitle = styled.p`
  color: ${(props) => props.theme.colors.gray};
  margin-bottom: 32px;
`;

const QuestionBox = styled.div`
  background: ${(props) => props.theme.colors.light};
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 24px;
  font-style: italic;
  border-left: 4px solid ${(props) => props.theme.colors.primary};
`;

const QuestionLabel = styled.p`
  font-weight: bold;
  margin-bottom: 8px;
  color: ${(props) => props.theme.colors.text};
`;

const AnswerLabel = styled.p`
  font-weight: bold;
  margin-bottom: 8px;
  color: ${(props) => props.theme.colors.text};
`;

export default function PsychologistForumList() {
  const theme = useTheme();
  const [questions, setQuestions] = useState<ForumQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    search: "",
    status: "nao-respondidas", // Default to unanswered for psychologist
  });

  const [answeringQuestion, setAnsweringQuestion] =
    useState<ForumQuestion | null>(null);
  const [answerContent, setAnswerContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      setLoading(true);
      const result = await forumService.getQuestions(); // I need getQuestions (all)
      if (result.status && result.data) {
        setQuestions(result.data);
      }
    } catch (error) {
      console.error("Erro ao carregar perguntas:", error);
    } finally {
      setLoading(false);
    }
  };

  const filtered = questions.filter((q) => {
    const textContent = (q.content + " " + q.title).toLowerCase();
    const matchesSearch = textContent.includes(filters.search.toLowerCase());
    const isAnswered = q.answers && q.answers.length > 0;
    const matchesStatus =
      filters.status === "todas" ||
      (filters.status === "respondidas" && isAnswered) ||
      (filters.status === "nao-respondidas" && !isAnswered);

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const handleOpenAnswer = (question: ForumQuestion) => {
    setAnsweringQuestion(question);
    setAnswerContent("");
  };

  const handleCloseAnswer = () => {
    setAnsweringQuestion(null);
    setAnswerContent("");
  };

  const handleSubmitAnswer = async () => {
    if (!answeringQuestion || !answerContent.trim()) return;

    try {
      setSubmitting(true);
      const result = await forumService.createAnswer({
        questionId: answeringQuestion.id,
        content: answerContent,
      });

      if (result.status) {
        showAlert.success("Sucesso", "Resposta enviada com sucesso!");
        handleCloseAnswer();
        loadQuestions(); // Refresh list
      } else {
        showAlert.error("Erro", result.message || "Erro ao enviar resposta.");
      }
    } catch (error) {
      showAlert.error("Erro", "Falha ao processar resposta.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "40px auto", padding: "20px" }}>
      <BackButton />

      <Title>Fórum de Dúvidas</Title>
      <Subtitle>Responda às perguntas dos pacientes</Subtitle>

      <FilterBar>
        <FilterGroup>
          <Label>Buscar</Label>
          <SearchInput
            placeholder="Palavras chaves..."
            value={filters.search}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, search: e.target.value }))
            }
          />
        </FilterGroup>

        <FilterGroup>
          <Label>Status</Label>
          <StatusSelect
            value={filters.status}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, status: e.target.value }))
            }
          >
            <option value="todas">Todas</option>
            <option value="respondidas">Respondidas</option>
            <option value="nao-respondidas">Pendentes de Resposta</option>
          </StatusSelect>
        </FilterGroup>
      </FilterBar>

      <QuestionList>
        {loading ? (
          <div style={{ padding: "20px", textAlign: "center" }}>
            Carregando...
          </div>
        ) : paginated.length === 0 ? (
          <div style={{ padding: "20px", textAlign: "center" }}>
            Nenhuma pergunta encontrada.
          </div>
        ) : (
          paginated.map((q) => (
            <QuestionCard key={q.id} answered={false}>
              <div>
                <QuestionHeader>
                  <QuestionText>{q.content}</QuestionText>
                  <QuestionDate>
                    {q.theme?.title} •{" "}
                    {format(new Date(q.createdAt), "dd/MM/yyyy HH:mm", {
                      locale: ptBR,
                    })}
                  </QuestionDate>
                </QuestionHeader>

                {q.answers && q.answers.length > 0 ? (
                  <AnswerBox>
                    <strong>Sua resposta:</strong> {q.answers[0].content}
                  </AnswerBox>
                ) : (
                  <div style={{ marginTop: "16px" }}>
                    <Button
                      variant="secondary"
                      onClick={() => handleOpenAnswer(q)}
                    >
                      <MessageCircle size={16} style={{ marginRight: "8px" }} />
                      Responder
                    </Button>
                  </div>
                )}
              </div>
            </QuestionCard>
          ))
        )}
      </QuestionList>

      {totalPages > 1 && (
        <Pagination>
          <PageButton
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            Anterior
          </PageButton>
          <span>
            Página {currentPage} de {totalPages}
          </span>
          <PageButton
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Próxima
          </PageButton>
        </Pagination>
      )}

      {/* Answer Modal */}
      {answeringQuestion && (
        <ModalOverlay onClick={handleCloseAnswer}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h3>Responder Pergunta</h3>
              <ModalClose onClick={handleCloseAnswer}>×</ModalClose>
            </ModalHeader>

            <div style={{ padding: "20px" }}>
              <QuestionLabel>Pergunta:</QuestionLabel>
              <QuestionBox>
                "{answeringQuestion.content}"
              </QuestionBox>

              <AnswerLabel>Sua Resposta:</AnswerLabel>
              <TextArea
                value={answerContent}
                onChange={(e) => setAnswerContent(e.target.value)}
                placeholder="Escreva sua orientação aqui..."
                rows={6}
                style={{ margin: 0, width: "100%" }}
              />

              <Button
                fullWidth
                style={{ marginTop: "24px" }}
                onClick={handleSubmitAnswer}
                disabled={!answerContent.trim() || submitting}
              >
                {submitting ? "Enviando..." : "Enviar Resposta"}{" "}
                <Send size={16} style={{ marginLeft: "8px" }} />
              </Button>
            </div>
          </ModalContent>
        </ModalOverlay>
      )}
    </div>
  );
}
