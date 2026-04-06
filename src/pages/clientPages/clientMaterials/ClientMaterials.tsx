import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  Container,
  Header,
  Title,
  SearchBar,
  Tabs,
  Tab,
  ContentGrid,
  MaterialCard,
  MaterialHeader,
  MaterialTitle,
  MaterialMeta,
  MaterialContent,
  EmptyState,
} from "./styles";
import {
  FileText,
  Video,
  Headphones,
  Search,
  BookOpen,
  FileType,
  ExternalLink,
} from "lucide-react";
import { useAuth } from "../../../context/authContext/AuthContext";
import recommendationsService, {
  Recommendation,
  UrlType,
} from "../../../services/recommendations/recommendations.service";
import { useTheme } from "styled-components";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { showAlert } from "../../../utils/sweetAlert";
import { BackButton } from "../../../components/backButton";

export default function ClientMaterials() {
  const theme = useTheme();
  const { user } = useAuth();
  const [materials, setMaterials] = useState<Recommendation[]>([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  const loadMaterials = useCallback(async () => {
    if (!user) return;
    try {
      setLoading(true);
      const result = await recommendationsService.findByPatient(+user.id);
      if (result.status && result.data) {
        setMaterials(result.data);
      }
    } catch (error) {
      console.error("Erro ao carregar materiais:", error);
      showAlert.error("Erro", "Não foi possível carregar os materiais.");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadMaterials();
  }, [loadMaterials]);

  const filtered = materials.filter((m) => {
    const matchesSearch =
      !search || m.urlLink.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "all" || m.urlType === typeFilter;
    return matchesSearch && matchesType;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video size={24} />;
      case "pdf":
        return <FileText size={24} />;
      case "audio":
        return <Headphones size={24} />;
      case "book":
        return <BookOpen size={24} />;
      case "doc":
        return <FileType size={24} />;
      default:
        return <ExternalLink size={24} />;
    }
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      video: "Vídeo",
      pdf: "PDF",
      audio: "Áudio",
      book: "Livro",
      doc: "Documento",
      others: "Outros",
    };
    return labels[type] || type;
  };

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

return (
    <Container>
      <BackButton />

      <Header>
        <Title>Meus Materiais</Title>
        <p style={{ color: theme.colors.gray, marginTop: "8px" }}>
          Recursos e recomendações compartilhadas pela sua psicóloga
        </p>
      </Header>

      <SearchBar>
        <Search size={20} />
        <input
          type="text"
          placeholder="Buscar por link ou conteúdo..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </SearchBar>

      <Tabs>
        <Tab
          $active={typeFilter === "all"}
          onClick={() => setTypeFilter("all")}
        >
          Todos ({materials.length})
        </Tab>
        <Tab
          $active={typeFilter === UrlType.VIDEO}
          onClick={() => setTypeFilter(UrlType.VIDEO)}
        >
          <Video size={16} /> Vídeos (
          {materials.filter((m) => m.urlType === UrlType.VIDEO).length})
        </Tab>
        <Tab
          $active={typeFilter === UrlType.PDF}
          onClick={() => setTypeFilter(UrlType.PDF)}
        >
          <FileText size={16} /> PDFs (
          {materials.filter((m) => m.urlType === UrlType.PDF).length})
        </Tab>
        <Tab
          $active={typeFilter === UrlType.AUDIO}
          onClick={() => setTypeFilter(UrlType.AUDIO)}
        >
          <Headphones size={16} /> Áudios (
          {materials.filter((m) => m.urlType === UrlType.AUDIO).length})
        </Tab>
        <Tab
          $active={typeFilter === UrlType.BOOK}
          onClick={() => setTypeFilter(UrlType.BOOK)}
        >
          <BookOpen size={16} /> Livros (
          {materials.filter((m) => m.urlType === UrlType.BOOK).length})
        </Tab>
      </Tabs>

      {filtered.length === 0 ? (
        <EmptyState>
          <p>
            {search || typeFilter !== "all"
              ? "Nenhum material encontrado com os filtros aplicados."
              : "Você ainda não possui materiais compartilhados."}
          </p>
        </EmptyState>
      ) : (
        <ContentGrid>
          {filtered.map((material) => (
            <MaterialCard key={material.id}>
              <MaterialHeader $color={theme.colors.primary}>
                {getIcon(material.urlType)}
                <div style={{ flex: 1 }}>
                  <MaterialTitle>
                    {getTypeLabel(material.urlType)}
                  </MaterialTitle>
                  <MaterialMeta>
                    Adicionado em{" "}
                    {new Date(material.createdAt).toLocaleDateString("pt-BR")}
                  </MaterialMeta>
                </div>
              </MaterialHeader>

              <MaterialContent>
                <a
                  href={material.urlLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: theme.colors.primary,
                    textDecoration: "none",
                    wordBreak: "break-all",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <ExternalLink size={16} />
                  {material.urlLink}
                </a>

                {material.urlType === "pdf" && (
                  <div style={{ marginTop: "16px" }}>
                    <iframe
                      src={material.urlLink}
                      width="100%"
                      height="400px"
                      style={{
                        border: `1px solid ${theme.colors.border}`,
                        borderRadius: "8px",
                      }}
                      title="PDF Preview"
                    />
                  </div>
                )}

                {material.urlType === "video" &&
                  material.urlLink.includes("youtube") && (
                    <div style={{ marginTop: "16px" }}>
                      <iframe
                        src={material.urlLink.replace("watch?v=", "embed/")}
                        width="100%"
                        height="300px"
                        style={{ borderRadius: "8px" }}
                        title="YouTube Video"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      />
                    </div>
                  )}

                {material.urlType === "audio" && (
                  <div style={{ marginTop: "16px" }}>
                    <audio controls style={{ width: "100%" }}>
                      <source src={material.urlLink} />
                      Seu navegador não suporta o elemento de áudio.
                    </audio>
                  </div>
                )}
              </MaterialContent>
            </MaterialCard>
          ))}
        </ContentGrid>
      )}
    </Container>
  );
}
