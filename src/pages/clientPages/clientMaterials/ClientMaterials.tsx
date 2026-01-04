// src/pages/Materials/Materials.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  Container,
  Header,
  BackLink,
  Title,
  SearchBar,
  Tabs,
  Tab,
  ContentGrid,
  MaterialCard,
  MaterialHeader,
  MaterialTitle,
  MaterialMeta,
  MaterialTags,
  Tag,
  MaterialContent,
  ExerciseSection,
  ExerciseItem,
  ExerciseCheckbox,
  ExerciseLabel,
  DownloadButton,
  EmptyState,
} from "./styles";
import {
  FileText,
  Video,
  Headphones,
  Download,
  CheckCircle,
  Circle,
  Search,
  BookOpen,
  Brain,
  Heart,
  Lightbulb,
  Target,
  Clock,
} from "lucide-react";

interface Material {
  id: string;
  type: "pdf" | "video" | "audio" | "exercise";
  title: string;
  description: string;
  date: Date;
  tags: string[];
  url?: string;
  exercises?: Exercise[];
}

interface Exercise {
  id: string;
  text: string;
  completed: boolean;
}

const materials: Material[] = [
  {
    id: "1",
    type: "pdf",
    title: "Técnicas de Respiração 4-7-8",
    description:
      "Guia completo para reduzir ansiedade com a respiração diafragmática.",
    date: new Date(2025, 10, 10),
    tags: ["respiração", "ansiedade", "relaxamento"],
    url: "/materials/respiracao-478.pdf",
  },
  {
    id: "2",
    type: "video",
    title: "Mindfulness em 5 Minutos",
    description:
      "Vídeo guiado para iniciantes praticarem atenção plena no dia a dia.",
    date: new Date(2025, 10, 8),
    tags: ["mindfulness", "meditação", "iniciante"],
    url: "https://youtube.com/watch?v=abc123",
  },
  {
    id: "3",
    type: "exercise",
    title: "Diário de Gratidão Semanal",
    description:
      "Exercício prático para cultivar positividade e bem-estar emocional.",
    date: new Date(2025, 10, 5),
    tags: ["gratidão", "exercício", "semanal"],
    exercises: [
      {
        id: "e1",
        text: "Escreva 3 coisas pelas quais você é grato hoje",
        completed: false,
      },
      {
        id: "e2",
        text: "Identifique uma pessoa que te ajudou esta semana",
        completed: true,
      },
      {
        id: "e3",
        text: "Registre um momento de alegria do dia",
        completed: false,
      },
    ],
  },
  {
    id: "4",
    type: "audio",
    title: "Relaxamento Muscular Progressivo",
    description: "Áudio de 15 minutos para aliviar tensão física e mental.",
    date: new Date(2025, 10, 3),
    tags: ["relaxamento", "corpo", "áudio"],
    url: "/materials/relaxamento.mp3",
  },
];

const getTypeIcon = (type: Material["type"]) => {
  switch (type) {
    case "pdf":
      return FileText;
    case "video":
      return Video;
    case "audio":
      return Headphones;
    case "exercise":
      return Target;
  }
};

const getTypeColor = (type: Material["type"]) => {
  switch (type) {
    case "pdf":
      return "#ef4444";
    case "video":
      return "#3b82f6";
    case "audio":
      return "#8b5cf6";
    case "exercise":
      return "#10b981";
  }
};

export default function ClientMaterials() {
  const [activeTab, setActiveTab] = useState<
    "all" | "pdf" | "video" | "audio" | "exercise"
  >("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [completedExercises, setCompletedExercises] = useState<Set<string>>(
    new Set()
  );

  const filteredMaterials = materials.filter((material) => {
    const matchesTab = activeTab === "all" || material.type === activeTab;
    const matchesSearch =
      material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      material.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      material.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return matchesTab && matchesSearch;
  });

  const toggleExercise = (exerciseId: string) => {
    setCompletedExercises((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(exerciseId)) {
        newSet.delete(exerciseId);
      } else {
        newSet.add(exerciseId);
      }
      return newSet;
    });
  };

  return (
    <Container>
      <BackLink to="/cliente">Voltar</BackLink>
      <Header>
        <Title>Materiais & Exercícios</Title>
        <p>Recursos recomendados pela Dra. Vitória para seu desenvolvimento</p>
      </Header>

      <SearchBar>
        <Search size={20} />
        <input
          type="text"
          placeholder="Buscar por título, tag ou descrição..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </SearchBar>

      <Tabs>
        <Tab $active={activeTab === "all"} onClick={() => setActiveTab("all")}>
          <BookOpen size={18} />
          Todos
        </Tab>
        <Tab $active={activeTab === "pdf"} onClick={() => setActiveTab("pdf")}>
          <FileText size={18} />
          PDFs
        </Tab>
        <Tab
          $active={activeTab === "video"}
          onClick={() => setActiveTab("video")}
        >
          <Video size={18} />
          Vídeos
        </Tab>
        <Tab
          $active={activeTab === "audio"}
          onClick={() => setActiveTab("audio")}
        >
          <Headphones size={18} />
          Áudios
        </Tab>
        <Tab
          $active={activeTab === "exercise"}
          onClick={() => setActiveTab("exercise")}
        >
          <Target size={18} />
          Exercícios
        </Tab>
      </Tabs>

      <ContentGrid>
        {filteredMaterials.length === 0 ? (
          <EmptyState>
            <BookOpen size={64} />
            <p>Nenhum material encontrado</p>
            <span>Tente ajustar os filtros ou a busca</span>
          </EmptyState>
        ) : (
          filteredMaterials.map((material) => {
            const Icon = getTypeIcon(material.type);
            const color = getTypeColor(material.type);

            return (
              <MaterialCard key={material.id}>
                <MaterialHeader $color={color}>
                  <Icon size={24} />
                  <MaterialTitle>{material.title}</MaterialTitle>
                </MaterialHeader>

                <MaterialMeta>
                  <span>
                    {format(material.date, "dd 'de' MMMM", { locale: ptBR })}
                  </span>
                  <span>•</span>
                  <span>
                    {material.type === "pdf"
                      ? "PDF"
                      : material.type === "video"
                      ? "Vídeo"
                      : material.type === "audio"
                      ? "Áudio"
                      : "Exercício"}
                  </span>
                </MaterialMeta>

                <MaterialContent>
                  <p>{material.description}</p>
                </MaterialContent>

                <MaterialTags>
                  {material.tags.map((tag) => (
                    <Tag key={tag}>#{tag}</Tag>
                  ))}
                </MaterialTags>

                {material.type === "exercise" && material.exercises ? (
                  <ExerciseSection>
                    <h4>Atividades para esta semana:</h4>
                    {material.exercises.map((exercise) => (
                      <ExerciseItem key={exercise.id}>
                        <ExerciseCheckbox
                          $checked={completedExercises.has(exercise.id)}
                          onClick={() => toggleExercise(exercise.id)}
                        >
                          {completedExercises.has(exercise.id) ? (
                            <CheckCircle size={16} />
                          ) : (
                            <Circle size={16} />
                          )}
                        </ExerciseCheckbox>
                        <ExerciseLabel
                          $checked={completedExercises.has(exercise.id)}
                        >
                          {exercise.text}
                        </ExerciseLabel>
                      </ExerciseItem>
                    ))}
                  </ExerciseSection>
                ) : material.url ? (
                  <DownloadButton
                    href={material.url}
                    target="_blank"
                    $color={color}
                  >
                    <Download size={18} />
                    {material.type === "pdf"
                      ? "Baixar PDF"
                      : material.type === "video"
                      ? "Assistir"
                      : "Ouvir"}
                  </DownloadButton>
                ) : null}
              </MaterialCard>
            );
          })
        )}
      </ContentGrid>
    </Container>
  );
}
