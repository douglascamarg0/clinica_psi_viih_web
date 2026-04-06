// src/pages/Home/Home.tsx
import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/authContext/AuthContext";
import { 
  Heart, 
  MessageCircle, 
  Calendar, 
  Brain, 
  Sparkles,
  Users,
  Star,
  ChevronLeft,
  ChevronRight,
  MessageSquare
} from "lucide-react";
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
  FeatureCard,
  FeatureIcon,
  FeatureTitle,
  FeatureDescription,
  StatsSection,
  StatsGrid,
  StatItem,
  StatNumber,
  StatLabel,
  ContactSection,
  ContactText,
  ForumSection,
  ForumTitle,
  ForumSubtitle,
  CarouselContainer,
  CarouselTrack,
  QuestionCard,
  QuestionLabel,
  QuestionTitle,
  AnswerSection,
  AnswerLabel,
  AnswerText,
  CarouselButton,
  CarouselDots,
  CarouselDot,
  ViewAllLink,
  EmptyForumState,
} from "./styles";
import { useTheme } from "styled-components";
import { Button } from "../../components/button/Button";
import { ConsentModal } from "../../components/consent/ConsentModal";
import forumService, { ForumQuestion } from "../../services/forum/forum.service";
import { LoadingSpinner } from "../../components/loading/LoadingSpinner";

const features = [
  {
    icon: Brain,
    color: "#6366f1",
    title: "Terapia Cognitivo-Comportamental",
    description: "Abordagem estruturada e baseada em evidências para identificar e modificar padrões de pensamento.",
  },
  {
    icon: Heart,
    color: "#ec4899",
    title: "Saúde Emocional",
    description: "Acompanhamento humanizado para desenvolver inteligência emocional e autorregulação.",
  },
  {
    icon: MessageCircle,
    color: "#8b5cf6",
    title: "Terapia Online",
    description: "Atendimento por vídeo-consulta com a mesma qualidade e efectividad do presencial.",
  },
  {
    icon: Calendar,
    color: "#06b6d4",
    title: "Autoconhecimento",
    description: "Espaço seguro para explorar suas emoções e desenvolver novas perspectivas de vida.",
  },
  {
    icon: Sparkles,
    color: "#f59e0b",
    title: "Desenvolvimento Pessoal",
    description: "Ferramentas práticas para alcance de objetivos e crescimento individual.",
  },
  {
    icon: Users,
    color: "#10b981",
    title: "Relacionamentos",
    description: "Apoio para melhorar comunicação, vínculos e dinâmicas relacionais.",
  },
];

function ForumCarousel() {
  const theme = useTheme();
  const [questions, setQuestions] = useState<ForumQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(404);

  const loadQuestions = useCallback(async () => {
    try {
      const response = await forumService.getQuestions();
      if (response.status && response.data) {
        const withAnswers = response.data.filter(
          (q) => q.answers && q.answers.length > 0 && q.isApproved
        );
        const shuffled = withAnswers.sort(() => Math.random() - 0.5).slice(0, 6);
        setQuestions(shuffled);
      }
    } catch (error) {
      console.error("Error loading forum questions", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  useEffect(() => {
    const updateWidth = () => {
      if (window.innerWidth < 768) {
        setCardWidth(324);
      } else {
        setCardWidth(404);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const maxIndex = Math.max(0, questions.length - 1);
  const translateX = currentIndex * -cardWidth;

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  if (loading) {
    return (
      <ForumSection>
        <ForumTitle>O que perguntam no fórum</ForumTitle>
        <ForumSubtitle>
          Tire suas dúvidas sobre saúde mental e psicologia
        </ForumSubtitle>
        <LoadingSpinner />
      </ForumSection>
    );
  }

  if (questions.length === 0) {
    return (
      <ForumSection>
        <ForumTitle>O que perguntam no fórum</ForumTitle>
        <ForumSubtitle>
          Tire suas dúvidas sobre saúde mental e psicologia
        </ForumSubtitle>
        <EmptyForumState>
          <MessageSquare size={48} style={{ opacity: 0.3, marginBottom: 16 }} />
          <h3>Nenhuma pergunta respondida ainda</h3>
          <p>Seja o primeiro a fazer uma pergunta no fórum!</p>
        </EmptyForumState>
      </ForumSection>
    );
  }

  return (
    <ForumSection>
      <ForumTitle>O que perguntam no fórum</ForumTitle>
      <ForumSubtitle>
        Tire suas dúvidas sobre saúde mental e psicologia
      </ForumSubtitle>

      <CarouselContainer>
        <CarouselButton 
          $direction="left" 
          onClick={handlePrev} 
          disabled={currentIndex === 0}
        >
          <ChevronLeft size={24} />
        </CarouselButton>

        <CarouselTrack $translate={translateX}>
          {questions.map((question) => (
            <QuestionCard key={question.id}>
              <QuestionLabel>
                {question.theme?.title || "Dúvida"}
              </QuestionLabel>
              <QuestionTitle>
                {question.isAnonymous ? "Pergunta anônima" : question.title}
              </QuestionTitle>
              
              {question.answers && question.answers[0] && (
                <AnswerSection>
                  <AnswerLabel>Resposta</AnswerLabel>
                  <AnswerText>
                    {question.answers[0].content.length > 200
                      ? question.answers[0].content.substring(0, 200) + "..."
                      : question.answers[0].content}
                  </AnswerText>
                </AnswerSection>
              )}
            </QuestionCard>
          ))}
        </CarouselTrack>

        <CarouselButton 
          $direction="right" 
          onClick={handleNext} 
          disabled={currentIndex >= maxIndex}
        >
          <ChevronRight size={24} />
        </CarouselButton>
      </CarouselContainer>

      {questions.length > 1 && (
        <CarouselDots>
          {questions.map((_, index) => (
            <CarouselDot
              key={index}
              $active={index === currentIndex}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </CarouselDots>
      )}

      <ViewAllLink>
        <Link to="/forum">
          <Button variant="outline">
            Ver todas as perguntas
          </Button>
        </Link>
      </ViewAllLink>
    </ForumSection>
  );
}

export default function Home() {
  const { user } = useAuth();
  const theme = useTheme();

  const getButtonConfig = () => {
    if (!user) {
      return { text: "Área do Usuário", link: "/login" };
    }

    return { text: "Meu Painel", link: "/dashboard" };
  };

  const buttonConfig = getButtonConfig();

  return (
    <>
      <ConsentModal />
      <Hero>
        <ProfileImg title="Psicóloga Vitória Santos" />
        <Title>Vitória Santos</Title>
        <Subtitle>Psicóloga CRP 06/123456</Subtitle>
        <Tagline>Transformando vidas através da escuta qualificada e acolhimento humanizado</Tagline>
        <ButtonGroup>
          <Link to="/forum">
            <Button>
              <MessageCircle size={18} style={{ marginRight: 8 }} />
              Tirar Dúvidas
            </Button>
          </Link>
          <Link to={buttonConfig.link}>
            <Button 
              variant={theme.isDark ? "outline" : "secondary"}
              style={theme.isDark ? { 
                background: 'rgba(255,255,255,0.1)', 
                border: '2px solid rgba(255,255,255,0.3)',
                color: 'white'
              } : {}}
            >
              {buttonConfig.text}
            </Button>
          </Link>
        </ButtonGroup>
      </Hero>

      <Section id="sobre">
        <SectionTitle>Sobre Mim</SectionTitle>
        <AboutText>
          Sou psicóloga especializada em terapia cognitivo-comportamental (TCC), com formação sólida 
          e experiência em ajudar pessoas a superarem desafios emocionais. Meu trabalho é centrado 
          no acolhimento e na construção de um espaço seguro, onde você pode se expresar livremente 
          e encontrar ferramentas práticas para melhorar sua qualidade de vida.
          <br /><br />
          Acredito que cada pessoa possui recursos internos para enfrentar suas dificuldades, 
          e meu papel é auxiliar na descoberta e no desenvolvimento desses potenciais.
        </AboutText>
      </Section>

      <StatsSection>
        <StatsGrid>
          <StatItem>
            <StatNumber>500+</StatNumber>
            <StatLabel>Pacientes Atendidos</StatLabel>
          </StatItem>
          <StatItem>
            <StatNumber>8+</StatNumber>
            <StatLabel>Anos de Experiência</StatLabel>
          </StatItem>
          <StatItem>
            <StatNumber>4.9</StatNumber>
            <StatLabel>
              <Star size={20} fill="#fbbf24" color="#fbbf24" style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Avaliação Média
            </StatLabel>
          </StatItem>
        </StatsGrid>
      </StatsSection>

      <ForumCarousel />

      <Section>
        <ExpertiseTitle>Como Posso Ajudar</ExpertiseTitle>
        <Grid>
          {features.map((feature, index) => (
            <FeatureCard key={index}>
              <FeatureIcon $color={feature.color}>
                <feature.icon size={32} strokeWidth={1.5} />
              </FeatureIcon>
              <FeatureTitle>{feature.title}</FeatureTitle>
              <FeatureDescription>{feature.description}</FeatureDescription>
            </FeatureCard>
          ))}
        </Grid>
      </Section>

      <ContactSection>
        <SectionTitle>Vamos Conversar?</SectionTitle>
        <ContactText>
          Se você está buscando um espaço de escuta e acolhimento, entre em contato.
          <br />
          Estou disponível para esclarecer suas dúvidas e iniciar seu processo de transformação.
          <br /><br />
          <Link to="/login">
            <Button>
              Agendar Consulta
            </Button>
          </Link>
        </ContactText>
      </ContactSection>
    </>
  );
}
