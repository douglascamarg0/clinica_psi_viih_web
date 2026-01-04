// src/pages/Forum/Questions/ForumQuestions.tsx
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import {
  Container,
  BackLink,
  Header,
  ActionBar,
  AskButton,
  FilterBar,
  FilterGroup,
  Label,
  SearchInput,
  AgeInput,
  SexSelect,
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
import { Button } from "../../../components/button/Button";

const mockQuestions = [
  {
    id: 1,
    text: "Estou muito ansiosa com o trabalho...",
    answered: true,
    answer:
      "Respire fundo 4-7-8 e identifique gatilhos. Vamos trabalhar nisso na próxima sessão.",
    date: "14/11/2025 ás 14:30",
    idade: 28,
    sexo: "feminino",
  },
  {
    id: 2,
    text: "Tenho medo de falar em público...",
    answered: false,
    date: "13/11/2025 ás 14:30",
    idade: 35,
    sexo: "masculino",
  },
  {
    id: 3,
    text: "Como lidar com pensamentos intrusivos?",
    answered: true,
    answer: "Pratique mindfulness 5 min/dia. Anote e desafie os pensamentos.",
    date: "12/11/2025 ás 14:30",
    idade: 22,
    sexo: "outro",
  },
  {
    id: 4,
    text: "Meu medo de socializar é cada vez mais grande...",
    answered: true,
    answer: "Pratique mindfulness 5 min/dia e desafie seus pensamentos.",
    date: "10/11/2025 ás 14:30",
    idade: 40,
    sexo: "masculino",
  },
  {
    id: 5,
    text: "Como lidar com minha ansiedade?",
    answered: false,
    date: "09/11/2025 ás 14:30",
    idade: 25,
    sexo: "feminino",
  },
  {
    id: 6,
    text: "Meu parceiro não me apoia...",
    answered: true,
    answer: "Pratique técnicas de apoio mútuo com o parceiro.",
    date: "08/11/2025 ás 14:30",
    idade: 30,
    sexo: "outro",
  },
  {
    id: 7,
    text: "Meu trabalho é muito estressante...",
    answered: false,
    date: "07/11/2025 ás 14:30",
    idade: 22,
    sexo: "masculino",
  },
  {
    id: 8,
    text: "Como lidar com meu medo de fracassar?",
    answered: true,
    answer: "Pratique técnicas de resiliência e desafie seus pensamentos.",
    date: "06/11/2025 ás 14:30",
    idade: 35,
    sexo: "feminino",
  },
  {
    id: 9,
    text: "Meu relacionamento com meu pai é cada vez mais distante...",
    answered: false,
    date: "05/11/2025 ás 14:30",
    idade: 45,
    sexo: "masculino",
  },
  {
    id: 10,
    text: "Como lidar com minha autoestima baixa?",
    answered: true,
    answer: "Pratique técnicas de autoestima e desafie seus pensamentos.",
    date: "04/11/2025 ás 14:30",
    idade: 28,
    sexo: "feminino",
  },
  {
    id: 11,
    text: "Meu filho sofre de ansiedade...",
    answered: false,
    date: "03/11/2025 ás 14:30",
    idade: 32,
    sexo: "feminino",
  },
  {
    id: 12,
    text: "Meu medo de falar em público é cada vez maior...",
    answered: true,
    answer:
      "Pratique técnicas de respiração profunda e desafie seus pensamentos.",
    date: "02/11/2025 ás 14:30",
    idade: 25,
    sexo: "masculino",
  },
  {
    id: 13,
    text: "Como lidar com meu medo de falar com a polícia?",
    answered: false,
    date: "01/11/2025 ás 14:30",
    idade: 40,
    sexo: "outro",
  },
  {
    id: 14,
    text: "Meu filho sofre de depressão...",
    answered: true,
    answer: "Pratique técnicas de resiliência e desafie seus pensamentos.",
    date: "31/10/2025 ás 14:30",
    idade: 35,
    sexo: "masculino",
  },
  {
    id: 15,
    text: "Como lidar com meu medo de falar com médicos?",
    answered: false,
    date: "30/10/2025 ás 14:30",
    idade: 45,
    sexo: "feminino",
  },
  {
    id: 16,
    text: "Meu filho sofre de ansiedade...",
    answered: true,
    answer:
      "Pratique técnicas de respiração profunda e desafie seus pensamentos.",
    date: "29/10/2025 ás 14:30",
    idade: 28,
    sexo: "feminino",
  },
  {
    id: 17,
    text: "Como lidar com minha ansiedade?",
    answered: false,
    date: "28/10/2025 ás 14:30",
    idade: 30,
    sexo: "masculino",
  },
  {
    id: 18,
    text: "Meu filho sofre de depressão...",
    answered: true,
    answer: "Pratique técnicas de resiliência e desafie seus pensamentos.",
    date: "27/10/2025 ás 14:30",
    idade: 35,
    sexo: "masculino",
  },
  {
    id: 19,
    text: "Como lidar com meu medo de falar com a polícia?",
    answered: false,
    date: "26/10/2025 ás 14:30",
    idade: 40,
    sexo: "outro",
  },
  {
    id: 20,
    text: "Meu filho sofre de ansiedade...",
    answered: true,
    answer:
      "Pratique técnicas de respiração profunda e desafie seus pensamentos.",
    date: "25/10/2025 ás 14:30",
    idade: 28,
    sexo: "feminino",
  },
];

const ITEMS_PER_PAGE = 5;

export default function ForumQuestions() {
  const { themeId } = useParams();
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    search: "",
    idade: "",
    sexo: "",
    status: "todas",
  });

  const themeName =
    {
      ansiedade: "Ansiedade e Estresse",
      relacionamentos: "Relacionamentos",
      autoestima: "Autoestima",
    }[themeId || ""] || "Fórum";

  const filtered = mockQuestions.filter((q) => {
    const matchesSearch = q.text
      .toLowerCase()
      .includes(filters.search.toLowerCase());
    const matchesIdade = !filters.idade || q.idade === Number(filters.idade);
    const matchesSexo = !filters.sexo || q.sexo === filters.sexo;
    const matchesStatus =
      filters.status === "todas" ||
      (filters.status === "respondidas" && q.answered) ||
      (filters.status === "nao-respondidas" && !q.answered);
    return matchesSearch && matchesIdade && matchesSexo && matchesStatus;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <Container>
      <BackLink to="/forum">Voltar aos Temas</BackLink>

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
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, search: e.target.value }))
            }
          />
        </FilterGroup>

        <FilterGroup>
          <Label>Idade</Label>
          <AgeInput
            type="number"
            min="13"
            max="120"
            placeholder="Ex: 28"
            value={filters.idade}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, idade: e.target.value }))
            }
          />
        </FilterGroup>

        <FilterGroup>
          <Label>Sexo</Label>
          <SexSelect
            value={filters.sexo}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, sexo: e.target.value }))
            }
          >
            <option value="">Todos</option>
            <option value="feminino">Feminino</option>
            <option value="masculino">Masculino</option>
            <option value="outro">Outro</option>
            <option value="nao-informado">Prefiro não dizer</option>
          </SexSelect>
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
            <option value="nao-respondidas">Não respondidas</option>
          </StatusSelect>
        </FilterGroup>
      </FilterBar>

      <QuestionList>
        {paginated.map((q) => (
          <QuestionCard key={q.id} answered={q.answered}>
            <div>
              <QuestionHeader>
                <QuestionText>{q.text}</QuestionText>
                <QuestionDate>
                  {q.idade} anos •{" "}
                  {q.sexo === "nao-informado" ? "Anônimo" : q.sexo} • {q.date}
                </QuestionDate>
              </QuestionHeader>
              {q.answered && (
                <AnswerBox>
                  <strong>Resposta da Dra. Vitória:</strong> {q.answer}
                </AnswerBox>
              )}
            </div>
          </QuestionCard>
        ))}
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
