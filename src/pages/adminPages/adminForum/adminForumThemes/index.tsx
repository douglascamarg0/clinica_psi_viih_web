// src/pages/adminPages/adminForum/adminForumThemes/index.tsx
import { useState, useEffect } from "react";
import { useTheme } from "styled-components";
import forumService, {
  ForumTheme,
} from "../../../../services/forum/forum.service";
import { showAlert } from "../../../../utils/sweetAlert";
import { Button } from "../../../../components/button/Button";
import { Textarea } from "../../../../components/textArea/TextArea";
import { MessageCircle, Power, Edit2, Trash2 } from "lucide-react";
import { BackButton } from "../../../../components/backButton";

// Importing styles from parent folder for now, or we can duplicate/refactor
import {
  Container,
  Title,
  Form,
  FormGroup,
  Label,
  Input,
  SubmitButton,
  SectionTitle,
  ErrorMessage,
} from "../styles";

export default function AdminForumThemes() {
  const theme = useTheme();
  const [themes, setThemes] = useState<ForumTheme[]>([]);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({ title: false });

  useEffect(() => {
    loadThemes();
  }, []);

  const loadThemes = async () => {
    try {
      setLoading(true);
      const result = await forumService.getThemes();
      if (result.status && result.data) {
        setThemes(result.data);
      } else {
        showAlert.error("Erro", result.message || "Erro ao carregar temas");
      }
    } catch (error) {
      console.error(error);
      showAlert.error("Erro", "Erro desconhecido ao carregar temas");
    } finally {
      setLoading(false);
    }
  };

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
        loadThemes();
      } else {
        showAlert.error("Erro", result.message);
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
          loadThemes();
        } else {
          showAlert.error("Erro", result.message);
        }
      } catch (error) {
        showAlert.error("Erro", "Falha ao excluir.");
      }
    }
  };

  return (
    <Container>
      <BackButton />
      <Title>Gerenciamento de Temas</Title>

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
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          marginBottom: "40px",
        }}
      >
        {themes.length === 0 && !loading && (
          <p style={{ color: theme.colors.gray, fontStyle: "italic" }}>
            Nenhum tema encontrado.
          </p>
        )}
        {themes.map((themeItem) => (
          <div
            key={themeItem.id}
            style={{
              background: theme.colors.card,
              padding: "15px",
              borderRadius: "8px",
              boxShadow: theme.shadow,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: themeItem.isActive ? 1 : 0.6,
              border: `1px solid ${theme.colors.border}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <div
                style={{
                  background: theme.isDark ? "rgba(99, 102, 241, 0.2)" : "#e0f2fe",
                  padding: "10px",
                  borderRadius: "8px",
                  color: theme.colors.primary,
                }}
              >
                <MessageCircle size={24} />
              </div>
              <div>
                <h4
                  style={{
                    margin: "0 0 4px",
                    fontSize: "1.1rem",
                    color: theme.colors.text,
                  }}
                >
                  {themeItem.title}
                </h4>
                <p style={{ margin: 0, fontSize: "0.9rem", color: theme.colors.gray }}>
                  {themeItem.description || "Sem descrição"} •{" "}
                  {themeItem.totalQuestions || 0} perguntas
                </p>
              </div>
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <Button
                title={themeItem.isActive ? "Desativar" : "Ativar"}
                onClick={() => handleToggleActive(themeItem)}
                style={{
                  padding: "8px",
                  background: themeItem.isActive 
                    ? (theme.isDark ? "rgba(100, 116, 139, 0.3)" : "#e2e8f0")
                    : (theme.isDark ? "rgba(16, 185, 129, 0.2)" : "#dcfce7"),
                  color: themeItem.isActive 
                    ? (theme.isDark ? "#94a3b8" : "#64748b")
                    : (theme.isDark ? "#34d399" : "#166534"),
                  border: "none",
                }}
              >
                <Power size={18} />
              </Button>
              <Button
                title="Editar"
                onClick={() => handleEditTheme(themeItem)}
                style={{
                  padding: "8px",
                  background: theme.isDark ? "rgba(99, 102, 241, 0.2)" : "#e0f2fe",
                  color: theme.isDark ? "#818cf8" : "#0369a1",
                  border: "none",
                }}
              >
                <Edit2 size={18} />
              </Button>
              <Button
                title="Excluir"
                onClick={() => handleDeleteTheme(themeItem.id)}
                style={{
                  padding: "8px",
                  background: theme.isDark ? "rgba(239, 68, 68, 0.2)" : "#fee2e2",
                  color: theme.isDark ? "#f87171" : "#b91c1c",
                  border: "none",
                }}
              >
                <Trash2 size={18} />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}
