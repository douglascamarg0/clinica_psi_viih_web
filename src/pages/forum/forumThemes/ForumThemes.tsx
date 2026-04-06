// src/pages/Forum/Themes/ForumThemes.tsx
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { 
  Heart, 
  Users, 
  Brain, 
  Activity, 
  MessageCircle, 
  Lightbulb,
  Sparkles,
  HelpCircle,
  MessageSquare
} from "lucide-react";
import { useTheme } from "styled-components";
import {
  Container,
  Title,
  Subtitle,
  Grid,
  ThemeCard,
  IconWrapper,
  ThemeName,
  StatsContainer,
  ThemeCount,
  AskButton,
  EmptyState,
  HeroSection,
} from "./styles";
import { Button } from "../../../components/button/Button";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { BackButton } from "../../../components/backButton";
import forumService, {
  ForumTheme,
} from "../../../services/forum/forum.service";

const iconMap: Record<string, { icon: React.ElementType; color: string }> = {
  "Ansiedade e Estresse": { icon: Brain, color: "#6366f1" },
  "Relacionamentos": { icon: Heart, color: "#ec4899" },
  "Autoestima": { icon: Sparkles, color: "#f59e0b" },
  "Depressão": { icon: Activity, color: "#8b5cf6" },
  "Saúde Mental": { icon: Lightbulb, color: "#06b6d4" },
  "Outros": { icon: HelpCircle, color: "#64748b" },
};

export default function ForumThemes() {
  const theme = useTheme();
  const [themes, setThemes] = useState<ForumTheme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadThemes();
  }, []);

  const loadThemes = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await forumService.getThemes();
      if (result.status && result.data) {
        setThemes(result.data);
      } else {
        setError(result.message || "Não foi possível carregar os temas.");
      }
    } catch (error: any) {
      console.error("Erro ao carregar temas:", error);
      setError("Erro de conexão com o servidor. Tente novamente mais tarde.");
    } finally {
      setLoading(false);
    }
  };

  const getIconData = (title: string) => {
    const found = Object.entries(iconMap).find(([key]) => 
      title.toLowerCase().includes(key.toLowerCase())
    );
    return found ? found[1] : { icon: MessageCircle, color: theme.colors.primary };
  };

  return (
    <Container>
      <BackButton />

      <HeroSection>
        <Title>Fórum de Apoio</Title>
        <Subtitle>
          Um espaço seguro para esclarecer suas dúvidas sobre saúde mental. 
          Tire suas perguntas anonymity e receba respostas de profissionais.
        </Subtitle>
      </HeroSection>

      <AskButton>
        <Link to="/forum/perguntar">
          <Button>
            <MessageSquare size={18} style={{ marginRight: 8 }} />
            Fazer uma Pergunta
          </Button>
        </Link>
      </AskButton>

      {loading ? (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <LoadingSpinner size="50px" />
          <p style={{ marginTop: "16px", color: theme.colors.gray }}>
            Carregando temas...
          </p>
        </div>
      ) : error ? (
        <EmptyState>
          <Activity size={48} />
          <h3>Ops! Algo deu errado</h3>
          <p>{error}</p>
          <Button variant="outline" onClick={loadThemes} style={{ marginTop: "16px" }}>
            Tentar Novamente
          </Button>
        </EmptyState>
      ) : themes.length === 0 ? (
        <EmptyState>
          <MessageCircle size={48} />
          <h3>Nenhum tema disponível</h3>
          <p>Em breve teremos temas disponíveis para discussão.</p>
        </EmptyState>
      ) : (
        <Grid>
          {themes.map((t) => {
            const { icon: Icon, color } = getIconData(t.title);
            const hasAnswers = (t.totalAnswered || 0) > 0;
            const totalQuestions = t.totalQuestions || 0;
            const totalAnswered = t.totalAnswered || 0;

            return (
              <Link key={t.id} to={`/forum/${t.id}`} state={{ title: t.title }}>
                <ThemeCard>
                  <IconWrapper $color={color}>
                    <Icon size={36} strokeWidth={1.5} />
                  </IconWrapper>
                  <ThemeName>{t.title}</ThemeName>
                  {t.description && (
                    <p style={{ 
                      color: theme.colors.gray, 
                      fontSize: "0.9rem", 
                      marginBottom: "16px",
                      lineHeight: 1.5,
                      flex: 1
                    }}>
                      {t.description}
                    </p>
                  )}
                  <StatsContainer>
                    <ThemeCount>
                      <MessageSquare size={14} />
                      {totalQuestions} {totalQuestions === 1 ? "pergunta" : "perguntas"}
                    </ThemeCount>
                    <ThemeCount $highlight={hasAnswers}>
                      {hasAnswers ? "✓" : "○"} {totalAnswered} {totalAnswered === 1 ? "respondida" : "respondidas"}
                    </ThemeCount>
                  </StatsContainer>
                </ThemeCard>
              </Link>
            );
          })}
        </Grid>
      )}
    </Container>
  );
}
