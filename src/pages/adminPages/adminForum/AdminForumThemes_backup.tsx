// src/pages/adminPages/adminForum/AdminForumThemes.tsx
import { useState, useEffect } from "react";
import {
  Container,
  Title,
  Subtitle,
  Form,
  FormGroup,
  Label,
  Input,
  SubmitButton,
  Grid,
  ThemeCard,
  ThemeIcon,
  ThemeName,
  ErrorMessage,
  SectionTitle,
  FilterContainer,
  QuestionList,
  QuestionCard,
  QuestionHeader,
  QuestionTitle,
  QuestionMeta,
  QuestionContent,
  AnswerSection,
  AnswerCard,
} from "./styles";
import { Button } from "../../../components/button/Button";
import { Link } from "react-router-dom";
import forumService, {
  ForumTheme,
  ForumQuestion,
} from "../../../services/forum/forum.service";
import usersService from "../../../services/users/users.service";
import { User } from "../../../services/auth/auth.service";
import { showAlert } from "../../../utils/sweetAlert";
import {
  MessageCircle,
  Search,
  Trash2,
  Edit2,
  CheckCircle,
  XCircle,
  Power,
} from "lucide-react";
import { Textarea } from "../../../components/textArea/TextArea";
import { Select } from "../../../components/select/Select";

export default function AdminForumThemes() {
  const [themes, setThemes] = useState<ForumTheme[]>([]);
  const [questions, setQuestions] = useState<ForumQuestion[]>([]);
  const [psychologists, setPsychologists] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  // Form State for Themes
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({ title: false });

  // Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [filterTheme, setFilterTheme] = useState("");
  const [filterPsychologist, setFilterPsychologist] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      console.log("Fetching forum data...");

      const [themesRes, questionsRes, psychRes] = await Promise.allSettled([
        forumService.getThemes(),
        forumService.getQuestions(),
        usersService.findByRole("psicologa"),
      ]);

      if (themesRes.status === "fulfilled") {
        console.log("Themes result:", themesRes.value);
        if (themesRes.value && themesRes.value.status && themesRes.value.data) {
          setThemes(themesRes.value.data);
        } else {
          console.error("Themes error or invalid format:", themesRes.value);
          showAlert.error(
            "Erro ao carregar temas",
            themesRes.value?.message || "Erro desconhecido",
          );
        }
      } else {
        console.error("Themes promise rejected:", themesRes.reason);
        showAlert.error("Erro de conexão", "Falha ao buscar temas.");
      }

      if (questionsRes.status === "fulfilled") {
        if (
          questionsRes.value &&
          questionsRes.value.status &&
          questionsRes.value.data
        ) {
          setQuestions(questionsRes.value.data);
        }
      }

      if (psychRes.status === "fulfilled") {
        const result = psychRes.value;
        if (Array.isArray(result)) {
          setPsychologists(result);
        } else if (result && (result as any).data) {
          setPsychologists((result as any).data);
        } else if (result && (result as any).users) {
          setPsychologists((result as any).users);
        }
      }
    } catch (error) {
      console.error("Erro geral no loadData", error);
    } finally {
      setLoading(false);
    }
  };

  // --- Theme Management ---

  const handleSaveTheme = async () => {
    if (!title.trim()) {
      setErrors({ title: true });
      return;
    }

    try {
      setLoading(true);
      let result;

      if (isEditing && editingId) {
        result = await forumService.updateTheme(editingId, {
          title,
          description,
        });
      } else {
        result = await forumService.createTheme({ title, description });
      }

      if (result.status) {
        showAlert.success(
          "Sucesso",
          isEditing ? "Tema atualizado!" : "Tema criado!",
        );
        setTitle("");
        setDescription("");
        setIsEditing(false);
        setEditingId(null);
        loadData(); // Reload to get updated list
      } else {
        showAlert.error("Erro", result.message || "Erro ao salvar tema.");
      }
    } catch (error) {
      showAlert.error("Erro", "Falha ao salvar tema.");
    } finally {
      setLoading(false);
    }
  };

  const handleEditTheme = (theme: ForumTheme) => {
    setIsEditing(true);
    setEditingId(theme.id);
    setTitle(theme.title);
    setDescription(theme.description || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingId(null);
    setTitle("");
    setDescription("");
  };

  const handleToggleActive = async (theme: ForumTheme) => {
    try {
      const result = await forumService.updateTheme(theme.id, {
        isActive: !theme.isActive,
      });
      if (result.status) {
        // Optimistic update
        setThemes((prev) =>
          prev.map((t) =>
            t.id === theme.id ? { ...t, isActive: !theme.isActive } : t,
          ),
        );
        showAlert.success(
          "Sucesso",
          `Tema ${!theme.isActive ? "ativado" : "desativado"}.`,
        );
      } else {
        showAlert.error("Erro", result.message);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteTheme = async (id: number) => {
    const confirmed = await showAlert.confirm(
      "Excluir Tema",
      "Tem certeza? Isso só é possível se não houver perguntas vinculadas.",
    );
    if (confirmed) {
      try {
        const result = await forumService.deleteTheme(id);
        if (result.status) {
          showAlert.success("Sucesso", "Tema excluído.");
          loadData();
        } else {
          showAlert.error("Erro", result.message);
        }
      } catch (error) {
        showAlert.error("Erro", "Falha ao excluir.");
      }
    }
  };

  // --- Filtering ---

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
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <Title>Gerenciamento do Fórum</Title>
        <Link to="/admin/dashboard">
          <Button variant="secondary">Voltar ao Dashboard</Button>
        </Link>
      </div>

      <SectionTitle>{isEditing ? "Editar Tema" : "Novo Tema"}</SectionTitle>
      <Form>
        <FormGroup>
          <Label>Título do Tema</Label>
          <Input
            placeholder="Ex: Ansiedade, Relacionamentos..."
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setErrors({ title: false });
            }}
            $hasError={errors.title}
          />
          {errors.title && <ErrorMessage>O título é obrigatório</ErrorMessage>}
        </FormGroup>
        <FormGroup>
          <Label>Descrição (Opcional)</Label>
          <Textarea
            placeholder="Breve descrição do tema..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />
        </FormGroup>
        <div style={{ display: "flex", gap: "10px" }}>
          <SubmitButton onClick={handleSaveTheme} disabled={loading}>
            {loading
              ? "Salvando..."
              : isEditing
                ? "Salvar Alterações"
                : "Adicionar Tema"}
          </SubmitButton>
          {isEditing && (
            <Button variant="secondary" onClick={handleCancelEdit}>
              Cancelar
            </Button>
          )}
        </div>
      </Form>

      <SectionTitle>Temas Ativos</SectionTitle>

      {/* Theme List View */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          marginBottom: "40px",
        }}
      >
        {themes.length === 0 && !loading && (
          <p style={{ color: "#666", fontStyle: "italic" }}>
            Nenhum tema encontrado. Adicione um novo tema acima.
          </p>
        )}
        {themes.map((theme) => (
          <div
            key={theme.id}
            style={{
              background: "#fff",
              padding: "15px",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: theme.isActive ? 1 : 0.6,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <div
                style={{
                  background: "#f0f9ff",
                  padding: "10px",
                  borderRadius: "8px",
                  color: theme.isActive ? "#0ea5e9" : "#9ca3af",
                }}
              >
                <MessageCircle size={24} />
              </div>
              <div>
                <h4
                  style={{
                    margin: "0 0 4px",
                    fontSize: "1.1rem",
                    color: "#333",
                  }}
                >
                  {theme.title}
                </h4>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#666" }}>
                  {theme.description || "Sem descrição"} •{" "}
                  {theme.totalQuestions || 0} perguntas
                </p>
              </div>
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <Button
                title={theme.isActive ? "Desativar" : "Ativar"}
                onClick={() => handleToggleActive(theme)}
                style={{
                  padding: "8px",
                  background: theme.isActive ? "#e2e8f0" : "#dcfce7",
                  color: theme.isActive ? "#64748b" : "#166534",
                }}
              >
                <Power size={18} />
              </Button>
              <Button
                title="Editar"
                onClick={() => handleEditTheme(theme)}
                style={{
                  padding: "8px",
                  background: "#e0f2fe",
                  color: "#0369a1",
                }}
              >
                <Edit2 size={18} />
              </Button>
              <Button
                title="Excluir"
                onClick={() => handleDeleteTheme(theme.id)}
                style={{
                  padding: "8px",
                  background: "#fee2e2",
                  color: "#b91c1c",
                }}
              >
                <Trash2 size={18} />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <SectionTitle>Monitoramento de Perguntas</SectionTitle>

      <FilterContainer>
        <div style={{ position: "relative", flex: 1 }}>
          <Search
            size={20}
            style={{
              position: "absolute",
              left: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "#9ca3af",
            }}
          />
          <Input
            placeholder="Buscar por palavra-chave..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: "40px" }}
          />
        </div>

        <Select
          value={filterTheme}
          onChange={(e) => setFilterTheme(e.target.value)}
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
          onChange={(e) => setFilterPsychologist(e.target.value)}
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
          <p style={{ textAlign: "center", color: "#666", padding: "20px" }}>
            Nenhuma pergunta encontrada com os filtros atuais.
          </p>
        ) : (
          filteredQuestions.map((q) => (
            <QuestionCard key={q.id}>
              <QuestionHeader>
                <QuestionTitle>{q.title}</QuestionTitle>
                <QuestionMeta>
                  {new Date(q.createdAt).toLocaleDateString()} •{" "}
                  {q.theme?.title || "Sem tema"} •{" "}
                  {q.isAnonymous ? "Anônimo" : q.user?.name}
                </QuestionMeta>
              </QuestionHeader>
              <QuestionContent>{q.content}</QuestionContent>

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
                    background: "#fff3cd",
                    color: "#856404",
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
