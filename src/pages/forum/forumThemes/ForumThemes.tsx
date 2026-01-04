// src/pages/Forum/Themes/ForumThemes.tsx
import { Link } from "react-router-dom";
import { Heart, Users, Brain } from "lucide-react";
import {
  Container,
  Title,
  Subtitle,
  Grid,
  ThemeCard,
  ThemeIcon,
  ThemeName,
  ThemeCount,
  AskButton,
  BackLink,
} from "./styles";
import { Button } from "../../../components/button/Button";

const themes = [
  { id: "ansiedade", name: "Ansiedade e Estresse", icon: Heart, count: 42 },
  { id: "relacionamentos", name: "Relacionamentos", icon: Users, count: 38 },
  { id: "autoestima", name: "Autoestima", icon: Brain, count: 29 },
];

export default function ForumThemes() {
  return (
    <Container>
      <BackLink to="/">Voltar ao Início</BackLink>

      <Title>Fórum de Apoio</Title>
      <Subtitle>
        Escolha um tema para ver perguntas e respostas anônimas
      </Subtitle>
      <AskButton>
        <Link to="/forum/perguntar">
          <Button fullWidth>Fazer uma Pergunta como Anônimo</Button>
        </Link>
      </AskButton>
      <Grid>
        {themes.map((theme) => (
          <Link key={theme.id} to={`/forum/${theme.id}`}>
            <ThemeCard>
              <ThemeIcon as={theme.icon} />
              <ThemeName>{theme.name}</ThemeName>
              <ThemeCount>{theme.count} perguntas</ThemeCount>
            </ThemeCard>
          </Link>
        ))}
      </Grid>
    </Container>
  );
}
