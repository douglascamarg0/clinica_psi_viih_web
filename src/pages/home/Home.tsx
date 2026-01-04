// src/pages/Home/Home.tsx
import { Link } from "react-router-dom";

import { Heart, MessageCircle, Calendar } from "lucide-react";
import {
  Hero,
  ProfileImg,
  Title,
  Subtitle,
  Tagline,
  ButtonGroup,
  Section,
  SectionTitle,
  AboutText,
  ExpertiseTitle,
  Grid,
} from "./styles";
import { Card } from "../../components/card/Card";
import { theme } from "../../styles/theme";
import { Button } from "../../components/button/Button";

export default function Home() {
  return (
    <>
      <Hero>
        <ProfileImg />
        <Title>Psicóloga Vitória Santos</Title>
        <Subtitle>CRP 06/123456</Subtitle>
        <Tagline>Atendimento humanizado, online e presencial</Tagline>
        <ButtonGroup>
          <Link to="/forum">
            <Button>Fazer uma Pergunta</Button>
          </Link>
          <Link to="/login">
            <Button variant="accent">Área do Cliente</Button>
          </Link>
        </ButtonGroup>
      </Hero>

      <Section>
        <SectionTitle>Sobre Mim</SectionTitle>
        <AboutText>
          Formada pela ANHANGUERA com especialização em
          <br />
          <strong>Terapia Cognitivo-Comportamental (TCC)</strong> e
          <strong> Abordagem Centrada na Pessoa</strong>.
          <br />
          Atuo com foco em autoconhecimento, regulação emocional e
          desenvolvimento pessoal.
        </AboutText>

        <ExpertiseTitle>Áreas de Atuação</ExpertiseTitle>
        <Grid>
          <Card>
            <Heart
              size={32}
              color={theme.colors.primary}
              style={{ marginBottom: "12px" }}
            />
            <h3 style={{ margin: "0 0 8px", fontSize: "1.3rem" }}>
              Ansiedade e Estresse
            </h3>
            <p
              style={{
                margin: 0,
                color: theme.colors.gray,
                fontSize: "0.95rem",
              }}
            >
              Técnicas comprovadas para reduzir sintomas e retomar o controle.
            </p>
          </Card>
          <Card>
            <MessageCircle
              size={32}
              color={theme.colors.secondary}
              style={{ marginBottom: "12px" }}
            />
            <h3 style={{ margin: "0 0 8px", fontSize: "1.3rem" }}>
              Relacionamentos
            </h3>
            <p
              style={{
                margin: 0,
                color: theme.colors.gray,
                fontSize: "0.95rem",
              }}
            >
              Melhore comunicação, resolva conflitos e fortaleça vínculos.
            </p>
          </Card>
          <Card>
            <Calendar
              size={32}
              color={theme.colors.accent}
              style={{ marginBottom: "12px" }}
            />
            <h3 style={{ margin: "0 0 8px", fontSize: "1.3rem" }}>
              Autoestima e Autoconhecimento
            </h3>
            <p
              style={{
                margin: 0,
                color: theme.colors.gray,
                fontSize: "0.95rem",
              }}
            >
              Descubra seu valor, defina metas e viva com propósito.
            </p>
          </Card>
        </Grid>
      </Section>
    </>
  );
}
