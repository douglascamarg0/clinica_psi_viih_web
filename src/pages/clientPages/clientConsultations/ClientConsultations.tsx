import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Container,
  HeaderContainer,
  ControlsContainer,
  SearchWrapper,
  ResponsiveActionButton,
  ButtonText,
} from "./styles";
import {
  MessageCircle,
  Search,
  ChevronLeft,
  ChevronRight,
  Calendar,
} from "lucide-react";
import { Button } from "../../../components/button/Button";
import { useTheme } from "styled-components";
import { EmptyState } from "../../../components/emptyState/EmptyState";
import consultationsService, {
  Consultation,
} from "../../../services/consultations/consultations.service";
import { Table, Thead, Tbody, Tr, Th, Td } from "../../../components/table";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { BackButton } from "../../../components/backButton";

export default function ClientConsultations() {
  const theme = useTheme();
  const navigate = useNavigate();
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // States for search and pagination
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    loadConsultations();
  }, []);

  const loadConsultations = async () => {
    try {
      setLoading(true);
      const result = await consultationsService.findAll();
      if (result.status && result.data) {
        setConsultations(result.data);
      } else {
        setError(result.message || "Erro ao carregar consultas");
      }
    } catch (err: any) {
      console.error("Erro ao carregar consultas:", err);
      setError("Erro ao carregar consultas. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  // Filter logic
  const filteredConsultations = consultations.filter((apt) => {
    if (!searchTerm) return true;
    const psychName = apt.psychologist?.name?.toLowerCase() || "";
    const dateStr = formatDate(apt.scheduledAt).toLowerCase();
    return (
      psychName.includes(searchTerm.toLowerCase()) ||
      dateStr.includes(searchTerm.toLowerCase())
    );
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredConsultations.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentConsultations = filteredConsultations.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((page) => page + 1);
  };

  const goToPrevPage = () => {
    if (currentPage > 1) setCurrentPage((page) => page - 1);
  };

  function formatDate(dateString: string) {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR");
  }

  function formatTime(dateString: string) {
    const date = new Date(dateString);
    return date.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  const getStatusLabel = (status: string) => {
    const map: { [key: string]: string } = {
      Agendado: "Agendado",
      Cancelado: "Cancelado",
      Pendente: "Pendente",
      Finalizado: "Finalizado",
      Reagendado: "Reagendado",
      // Keep legacy for safety
      scheduled: "Agendado",
      completed: "Finalizado",
      cancelled: "Cancelado",
      in_progress: "Pendente",
    };
    return map[status] || status;
  };

  const getStatusColor = (status: string) => {
    const map: { [key: string]: string } = {
      Agendado: "#e67e22",
      Finalizado: "#2e7d32",
      Cancelado: "#c62828",
      Pendente: "#1976d2",
      Reagendado: "#9b59b6",
      // Legacy
      scheduled: "#e67e22",
      completed: "#2e7d32",
      cancelled: "#c62828",
      in_progress: "#1976d2",
    };
    return map[status] || "#666";
  };

return (
    <Container>
      <BackButton />

      <HeaderContainer>
        <h1 style={{ color: theme.colors.text }}>Minhas Consultas</h1>
        <ControlsContainer>
          <SearchWrapper>
            <Search size={20} />
            <input
              type="text"
              placeholder="Buscar por data ou psicóloga..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </SearchWrapper>
        </ControlsContainer>
      </HeaderContainer>

      {error && (
        <p style={{ color: "red", textAlign: "center", margin: "20px 0" }}>
          {error}
        </p>
      )}

      {loading ? (
        <LoadingSpinner size="50px" />
      ) : filteredConsultations.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="Nenhuma consulta encontrada"
          description="Você ainda não possui agendamentos ou nenhum resultado corresponde à sua busca."
          action={
            <Link to="/cliente/agendar">
              <Button>Agendar Nova Consulta</Button>
            </Link>
          }
        />
      ) : (
        <>
          <Table>
            <Thead>
              <Tr>
                <Th>Psicóloga</Th>
                <Th>Data e Hora</Th>
                <Th>Status</Th>
                <Th>Ações</Th>
              </Tr>
            </Thead>
            <Tbody>
              {currentConsultations.map((apt) => (
                <Tr key={apt.id}>
                  <Td data-label="Psicóloga" style={{ fontWeight: "500" }}>
                    {apt.psychologist?.name || "Vitória Santos"}
                  </Td>
                  <Td data-label="Data e Hora">
                    {formatDate(apt.scheduledAt)} às{" "}
                    {formatTime(apt.scheduledAt)}
                  </Td>
                  <Td data-label="Status">
                    <span
                      style={{
                        backgroundColor: getStatusColor(apt.status) + "20",
                        color: getStatusColor(apt.status),
                        padding: "4px 10px",
                        borderRadius: "12px",
                        fontSize: "0.85rem",
                        fontWeight: "600",
                      }}
                    >
                      {getStatusLabel(apt.status)}
                    </span>
                  </Td>
                  <Td data-label="Ações">
                    <div
                      onClick={() =>
                        navigate("/cliente/chat", {
                          state: { consultationId: apt.id },
                        })
                      }
                      style={{ cursor: "pointer" }}
                    >
                      <ResponsiveActionButton variant="accent">
                        <MessageCircle size={18} />
                        <ButtonText>Acessar consulta</ButtonText>
                      </ResponsiveActionButton>
                    </div>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>

          {totalPages > 1 && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                marginTop: "24px",
                gap: "16px",
              }}
            >
              <Button
                variant="outline"
                onClick={goToPrevPage}
                disabled={currentPage === 1}
                style={{ padding: "8px 12px" }}
              >
                <ChevronLeft size={20} />
              </Button>
              <span style={{ fontSize: "0.9rem", color: theme.colors.gray }}>
                Página <strong>{currentPage}</strong> de {totalPages}
              </span>
              <Button
                variant="outline"
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                style={{ padding: "8px 12px" }}
              >
                <ChevronRight size={20} />
              </Button>
            </div>
          )}
        </>
      )}
    </Container>
  );
}
