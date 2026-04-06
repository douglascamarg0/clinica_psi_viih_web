// src/pages/adminPages/adminForum/adminForumQuestions/index.tsx
import { useState, useEffect } from "react";
import { useTheme } from "styled-components";
import forumService, {
  ForumQuestion,
} from "../../../../services/forum/forum.service";
import usersService from "../../../../services/users/users.service";
import { User } from "../../../../services/auth/auth.service";
import { showAlert } from "../../../../utils/sweetAlert";
import { Button } from "../../../../components/button/Button";
import { Input } from "../../../../components/input/Input";
import { Select } from "../../../../components/select/Select";
import { Search } from "lucide-react";
import { BackButton } from "../../../../components/backButton";

import {
  Container,
  Title,
  FilterContainer,
  QuestionList,
  QuestionCard,
  QuestionHeader,
  QuestionTitle,
  QuestionMeta,
  QuestionContent,
  AnswerSection,
  AnswerCard,
} from "../styles";

export default function AdminForumQuestions() {
  const theme = useTheme();
  const [questions, setQuestions] = useState<ForumQuestion[]>([]);
  const [psychologists, setPsychologists] = useState<User[]>([]);
  const [themes, setThemes] = useState<any[]>([]); // simplified type

  // Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [filterTheme, setFilterTheme] = useState("");
  const [filterPsychologist, setFilterPsychologist] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [themesRes, questionsRes, psychRes] = await Promise.allSettled([
        forumService.getThemes(),
        forumService.getQuestions(true),
        usersService.findByRole("psicologa"),
      ]);

      if (themesRes.status === "fulfilled" && themesRes.value.data) {
        setThemes(themesRes.value.data);
      }
      if (questionsRes.status === "fulfilled" && questionsRes.value.data) {
        setQuestions(questionsRes.value.data);
      }
      if (psychRes.status === "fulfilled") {
        const result = psychRes.value;
        if (Array.isArray(result)) setPsychologists(result);
        else if ((result as any).data) setPsychologists((result as any).data);
        else if ((result as any).users) setPsychologists((result as any).users);
      }
    } catch (error) {
      console.error(error);
      showAlert.error("Erro", "Erro ao carregar dados do fórum.");
    }
  };

  const handleApprove = async (id: number) => {
    try {
      const result = await forumService.approveQuestion(id);
      if (result.status) {
        showAlert.success("Sucesso", "Pergunta aprovada!");
        loadData();
      } else {
        showAlert.error("Erro", result.message);
      }
    } catch (error) {
      showAlert.error("Erro", "Falha ao aprovar pergunta.");
    }
  };

  const filteredQuestions = questions.filter((q) => {
    const matchesKeyword =
      q.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.content.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTheme = filterTheme ? q.themeId === Number(filterTheme) : true;

    const matchesPsychologist = filterPsychologist
      ? q.answers?.some((a) => a.userId === Number(filterPsychologist))
      : true;

    return matchesKeyword && matchesTheme && matchesPsychologist;
  });

  return (
    <Container>
      <BackButton />
      <Title>Monitoramento de Perguntas</Title>

      <FilterContainer>
        <div style={{ position: "relative", flex: 1 }}>
          <Search
            size={20}
            style={{
              position: "absolute",
              left: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              color: theme.colors.gray,
            }}
          />
          <Input
            placeholder="Buscar por palavra-chave..."
            value={searchTerm}
            onChange={(e: any) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: "40px" }}
          />
        </div>

        <Select
          value={filterTheme}
          onChange={(e: any) => setFilterTheme(e.target.value)}
          style={{ width: "200px" }}
        >
          <option value="">Todos os Temas</option>
          {themes.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </Select>

        <Select
          value={filterPsychologist}
          onChange={(e: any) => setFilterPsychologist(e.target.value)}
          style={{ width: "220px" }}
        >
          <option value="">Todas as Psicólogas</option>
          {psychologists.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </Select>
      </FilterContainer>

      <QuestionList>
        {filteredQuestions.length === 0 ? (
          <p style={{ textAlign: "center", color: theme.colors.gray, padding: "20px" }}>
            Nenhuma pergunta encontrada.
          </p>
        ) : (
          filteredQuestions.map((q) => (
            <QuestionCard
              key={q.id}
              style={{
                borderLeft: q.isApproved
                  ? "4px solid #10b981"
                  : "4px solid #f59e0b",
              }}
            >
              <QuestionHeader>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  {!q.isApproved && (
                    <span
                      style={{
                        background: "#fef3c7",
                        color: "#d97706",
                        padding: "2px 8px",
                        borderRadius: "4px",
                        fontSize: "0.8rem",
                        fontWeight: "bold",
                      }}
                    >
                      PENDENTE
                    </span>
                  )}
                  <QuestionTitle>{q.title}</QuestionTitle>
                </div>
                <QuestionMeta>
                  {new Date(q.createdAt).toLocaleDateString()} •{" "}
                  {q.theme?.title || "Sem tema"} •{" "}
                  {q.isAnonymous ? "Anônimo" : q.user?.name}
                </QuestionMeta>
              </QuestionHeader>
              <QuestionContent>{q.content}</QuestionContent>

              {!q.isApproved && (
                <div style={{ marginTop: "10px" }}>
                  <Button
                    onClick={() => handleApprove(q.id)}
                    style={{ background: "#10b981", color: "#fff", border: "none" }}
                  >
                    Aprovar Pergunta
                  </Button>
                </div>
              )}

              {q.answers && q.answers.length > 0 ? (
                <AnswerSection>
                  <h4>Respostas ({q.answers.length})</h4>
                  {q.answers.map((a) => (
                    <AnswerCard key={a.id}>
                      <strong>{a.user?.name} (Psicóloga):</strong>
                      <p>{a.content}</p>
                    </AnswerCard>
                  ))}
                </AnswerSection>
              ) : (
                <div
                  style={{
                    padding: "10px",
                    background: theme.isDark ? "rgba(245, 158, 11, 0.2)" : "#fff3cd",
                    color: theme.isDark ? "#fbbf24" : "#856404",
                    borderRadius: "4px",
                    marginTop: "10px",
                    fontSize: "0.9rem",
                  }}
                >
                  Aguardando resposta
                </div>
              )}
            </QuestionCard>
          ))
        )}
      </QuestionList>
    </Container>
  );
}
