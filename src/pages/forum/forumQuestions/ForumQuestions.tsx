import { useParams, Link, useLocation } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import { Heart, BadgeCheck, MessageCircle, Activity } from "lucide-react";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { EmptyState } from "../../../components/emptyState/EmptyState";
import {
  Container,
  Header,
  ActionBar,
  AskButton,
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
} from "./styles";
import { useTheme } from "styled-components";
import { Button } from "../../../components/button/Button";
import { BackButton } from "../../../components/backButton";
import forumService, {
  ForumQuestion,
} from "../../../services/forum/forum.service";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

const ITEMS_PER_PAGE = 5;

export default function ForumQuestions() {
  const theme = useTheme();
  const { themeId } = useParams();
  const location = useLocation();
  const [questions, setQuestions] = useState<ForumQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    search: "",
    idade: "",
    sexo: "",
    status: "todas",
  });

  const themeName = location.state?.title || "Perguntas do Tema";

  const loadQuestions = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await forumService.getQuestionsByTheme(Number(themeId));
      if (result.status && result.data) {
        setQuestions(result.data);
      } else {
        setError(result.message || "Erro ao carregar perguntas.");
      }
    } catch (error) {
      console.error("Erro ao carregar perguntas:", error);
      setError("Erro de conexão com o servidor.");
    } finally {
      setLoading(false);
    }
  }, [themeId]);

  useEffect(() => {
    if (themeId) {
      loadQuestions();
    }
  }, [themeId, loadQuestions]);

  const handleLike = async (answerId: number) => {
    try {
      const result = await forumService.likeAnswer(answerId);
      if (result.status && result.data) {
        const updatedLikes = result.data.likes; // Capture to avoid null check issues in map
        setQuestions((prev) =>
          prev.map((q) => {
            if (q.answers) {
              return {
                ...q,
                answers: q.answers.map((a) =>
                  a.id === answerId ? { ...a, likes: updatedLikes } : a,
                ),
              };
            }
            return q;
          }),
        );
      }
    } catch (error) {
      console.error("Erro ao curtir:", error);
    }
  };

  const filtered = questions.filter((q) => {
    const textContent = (q.content + " " + q.title).toLowerCase();
    const matchesSearch = textContent.includes(filters.search.toLowerCase());

    // Skipping age/sex filters for now as data is not available in backend entity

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

  return (
    <Container>
      <BackButton />
 
      <Header>{themeName}</Header>

      <ActionBar>
        <AskButton>
          <Link to="/forum/perguntar">
            <Button fullWidth>Fazer uma Pergunta Anônima</Button>
          </Link>
        </AskButton>
      </ActionBar>

      <FilterBar>
        <FilterGroup>
          <Label>Buscar</Label>
          <SearchInput
            placeholder="Palavras da pergunta..."
            value={filters.search}
            onChange={(e: any) =>
              setFilters((prev) => ({ ...prev, search: e.target.value }))
            }
          />
        </FilterGroup>

        <FilterGroup>
          <Label>Status</Label>
          <StatusSelect
            value={filters.status}
            onChange={(e: any) =>
              setFilters((prev) => ({ ...prev, status: e.target.value }))
            }
          >
            <option value="todas">Todas</option>
            <option value="respondidas">Respondidas</option>
            <option value="nao-respondidas">Não respondidas</option>
          </StatusSelect>
        </FilterGroup>
      </FilterBar>

      <QuestionList>
        {loading ? (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <LoadingSpinner size="50px" />
            <p
              style={{
                marginTop: "20px",
                color: theme.colors.gray,
                fontSize: "1rem",
              }}
            >
              Carregando perguntas...
            </p>
          </div>
        ) : error ? (
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
              color: "#ef4444",
            }}
          >
            <Activity
              size={48}
              style={{ margin: "0 auto 16px", opacity: 0.5 }}
            />
            <p>{error}</p>
            <Button
              variant="outline"
              onClick={loadQuestions}
              style={{ marginTop: "16px" }}
            >
              Tentar Novamente
            </Button>
          </div>
        ) : paginated.length === 0 ? (
          <EmptyState
            icon={MessageCircle}
            title={
              filtered.length === 0 && questions.length > 0
                ? "Nenhuma pergunta encontrada"
                : "Este tema está vazio"
            }
            description={
              filtered.length === 0 && questions.length > 0
                ? "Tente buscar por outros termos."
                : "Seja o primeiro a fazer uma pergunta sobre este assunto!"
            }
            action={
              <Link to="/forum/perguntar">
                <Button>Fazer Pergunta</Button>
              </Link>
            }
          />
        ) : (
          paginated.map((q) => (
            <QuestionCard
              key={q.id}
              answered={q.answers && q.answers.length > 0}
            >
              <div>
                <QuestionHeader>
                  <QuestionText>{q.content}</QuestionText>
                  <QuestionDate>
                    {format(new Date(q.createdAt), "dd/MM/yyyy 'às' HH:mm", {
                      locale: ptBR,
                    })}
                  </QuestionDate>
                </QuestionHeader>
                {q.answers && q.answers.length > 0 && (
                  <div style={{ marginTop: "16px" }}>
                    {q.answers.map((answer) => (
                      <AnswerBox key={answer.id}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: "8px",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                            }}
                          >
                            <strong style={{ color: theme.colors.secondary }}>
                              {answer.user?.name || "Psicóloga"}
                            </strong>
                            {(answer.user?.role === "psicologa" ||
                              answer.user?.name === "Vitória Santos") && (
                              <div
                                title="Psicóloga Verificada"
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  color: "#3b82f6",
                                }}
                              >
                                <BadgeCheck
                                  size={16}
                                  fill="#3b82f6"
                                  color="white"
                                />
                              </div>
                            )}
                          </div>
                          <span
                            style={{
                              fontSize: "0.8rem",
                              color: theme.colors.gray,
                            }}
                          >
                            {format(new Date(answer.createdAt), "dd MMM", {
                              locale: ptBR,
                            })}
                          </span>
                        </div>

                        <p
                          style={{
                            margin: 0,
                            color: theme.colors.text,
                            lineHeight: "1.5",
                          }}
                        >
                          {answer.content}
                        </p>

                        <div
                          style={{
                            marginTop: "12px",
                            display: "flex",
                            gap: "12px",
                          }}
                        >
                          <button
                            onClick={(e) => {
                              e.stopPropagation(); // Avoid triggering card events if valid
                              handleLike(answer.id);
                            }}
                            style={{
                              background: "none",
                              border: "none",
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                              cursor: "pointer",
                              color:
                                (answer.likes || 0) > 0
                                  ? "#ef4444"
                                  : theme.colors.gray,
                              fontSize: "0.85rem",
                            }}
                          >
                            <Heart
                              size={16}
                              fill={
                                (answer.likes || 0) > 0 ? "#ef4444" : "none"
                              }
                            />
                            {answer.likes || 0} Apoios
                          </button>
                        </div>
                      </AnswerBox>
                    ))}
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
    </Container>
  );
}
