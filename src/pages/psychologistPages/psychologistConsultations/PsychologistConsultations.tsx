import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Search,
  Plus,
  MessageCircle,
  X,
  CheckCircle,
  RefreshCw,
  XCircle,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  FileText,
  Edit,
  Filter,
  Calendar as CalendarIcon,
} from "lucide-react";
import { Button } from "../../../components/button/Button";
import { BackButton } from "../../../components/backButton";
import { useTheme } from "styled-components";
import consultationsService, {
  Consultation,
} from "../../../services/consultations/consultations.service";
import { showAlert } from "../../../utils/sweetAlert";
import { isTimeConflict } from "../../../utils/dateUtils";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";

// Reuse styles or define simple container
import {
  ResponsiveActionButton,
  ButtonText,
  HeaderContainer,
  SearchWrapper,
  ActionAccordionContainer,
  AccordionToggle,
  AccordionContent,
  DesktopActions,
  FiltersRow,
  StatusFilterGroup,
  StatusBadgeFilter,
  DateFilterWrapper,
  FilterLabel,
  FilterAccordionContainer,
  FilterToggle,
  FilterContent,
  TodayButton,
} from "./styles";
import { Table, Thead, Tbody, Tr, Th, Td } from "../../../components/table";

const MySwal = withReactContent(Swal);

export default function PsychologistConsultations() {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedActions, setExpandedActions] = useState<number[]>([]);

  // States for search, filtering and pagination
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilters, setStatusFilters] = useState<string[]>([]);
  const [dateFilter, setDateFilter] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const itemsPerPage = 5;

  // State for pending feedback filter
  const [onlyPendingFeedback, setOnlyPendingFeedback] = useState(false);

  useEffect(() => {
    loadConsultations();
    // Check if we should filter by today or finalized from dashboard
    if (location.state?.filter === "today") {
      const today = new Date().toISOString().split("T")[0];
      setDateFilter(today);
      setStatusFilters([]); // Clear status filters to show all today
      setOnlyPendingFeedback(false);
    } else if (location.state?.filter === "finalized") {
      setStatusFilters(["Finalizado"]);
      setDateFilter("");
      setOnlyPendingFeedback(false);
    } else if (location.state?.filter === "pending_feedback") {
      setStatusFilters(["Finalizado"]);
      setDateFilter("");
      setOnlyPendingFeedback(true);
    }
  }, [location.state]);

  const loadConsultations = async () => {
    try {
      const result = await consultationsService.findAll();
      if (result.status && result.data) {
        setConsultations(result.data);
      }
    } catch (error) {
      console.error("Erro ao carregar consultas:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleAccordion = (id: number) => {
    setExpandedActions((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id],
    );
  };

  // Filter logic
  const filteredConsultations = consultations.filter((consultation) => {
    // Apply search filter (Patient Name)
    if (searchTerm) {
      const patientName = consultation.patient?.name?.toLowerCase() || "";
      if (!patientName.includes(searchTerm.toLowerCase())) {
        return false;
      }
    }

    // Apply multiple status filters
    if (statusFilters.length > 0) {
      const status = consultation.status;
      // Normalize status for comparison if needed, but here it matches the badges
      if (!statusFilters.includes(status)) {
        return false;
      }
    }

    // Apply date filter
    if (dateFilter) {
      const consultationDate = new Date(consultation.scheduledAt)
        .toISOString()
        .split("T")[0];
      if (consultationDate !== dateFilter) {
        return false;
      }
    }

    // Apply pending feedback filter
    if (onlyPendingFeedback) {
      if (consultation.feedBack && consultation.feedBack.trim() !== "") {
        return false;
      }
    }

    return true;
  });

  const toggleStatusFilter = (status: string) => {
    setStatusFilters((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status],
    );
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilters([]);
    setDateFilter("");
    setOnlyPendingFeedback(false);
    setCurrentPage(1);
  };

  // Pagination logic
  const totalPages = Math.ceil(filteredConsultations.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentConsultations = filteredConsultations.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handleCancel = async (consultation: Consultation) => {
    const { value: reason } = await MySwal.fire({
      title: "Cancelar Consulta",
      input: "textarea",
      inputLabel: "Motivo do cancelamento",
      inputPlaceholder: "Digite o motivo...",
      inputAttributes: {
        "aria-label": "Motivo do cancelamento",
      },
      showCancelButton: true,
      confirmButtonText: "Confirmar Cancelamento",
      cancelButtonText: "Desistir",
      confirmButtonColor: "#c62828",
      inputValidator: (value: string) => {
        if (!value) {
          return "Você precisa digitar um motivo!";
        }
      },
    });

    if (reason) {
      try {
        setLoading(true);
        const result = await consultationsService.cancel(
          consultation.id,
          reason,
        );
        if (result.status) {
          showAlert.success(
            "Cancelada",
            "A consulta foi cancelada com sucesso.",
          );
          loadConsultations();
        } else {
          showAlert.error(
            "Erro",
            result.message || "Erro ao cancelar consulta",
          );
        }
      } catch (error) {
        showAlert.error("Erro", "Houve um erro ao processar sua solicitação.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleFinalize = async (consultation: Consultation) => {
    const { isConfirmed } = await MySwal.fire({
      title: "Finalizar Consulta?",
      text: "Deseja marcar esta consulta como finalizada?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Sim, finalizar",
      cancelButtonText: "Não",
      confirmButtonColor: "#2e7d32",
    });

    if (isConfirmed) {
      try {
        setLoading(true);
        const result = await consultationsService.finalize(consultation.id);
        if (result.status) {
          showAlert.success(
            "Finalizada",
            "A consulta foi marcada como finalizada.",
          );
          loadConsultations();
        } else {
          showAlert.error(
            "Erro",
            result.message || "Erro ao finalizar consulta",
          );
        }
      } catch (error) {
        showAlert.error("Erro", "Houve um erro ao processar sua solicitação.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleReschedule = async (consultation: Consultation) => {
    const { value: formValues } = await MySwal.fire({
      title: "Reagendar Consulta",
      html: `<div style="text-align: left;">
          <label style="display: block; margin-bottom: 8px; font-weight: 500;">Nova Data</label>
          <input id="swal-date" type="date" class="swal2-input" min="${
            new Date().toISOString().split("T")[0]
          }" style="width: 100%; margin: 0 0 16px 0;">
          
          <label style="display: block; margin-bottom: 8px; font-weight: 500;">Novo Horário</label>
          <input id="swal-time" type="time" class="swal2-input" style="width: 100%; margin: 0 0 16px 0;">
          
          <label style="display: block; margin-bottom: 8px; font-weight: 500;">Motivo do Reagendamento</label>
          <textarea id="swal-reason" class="swal2-textarea" placeholder="Descreva o motivo..." style="width: 100%; margin: 0;"></textarea>
        </div>`,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: "Reagendar",
      cancelButtonText: "Cancelar",
      preConfirm: () => {
        const date = (document.getElementById("swal-date") as HTMLInputElement)
          .value;
        const time = (document.getElementById("swal-time") as HTMLInputElement)
          .value;
        const reason = (
          document.getElementById("swal-reason") as HTMLTextAreaElement
        ).value;

        if (!date || !time || !reason) {
          Swal.showValidationMessage("Todos os campos são obrigatórios");
          return false;
        }

        // Verifica conflito
        if (isTimeConflict(date, time, consultations, consultation.id)) {
          Swal.showValidationMessage(
            "Este horário conflita com outra consulta agendada",
          );
          return false;
        }

        return { date, time, reason };
      },
    });

    if (formValues) {
      try {
        setLoading(true);
        const newScheduledAt = `${formValues.date}T${formValues.time}:00-03:00`;
        const result = await consultationsService.reschedule(
          consultation.id,
          newScheduledAt,
          formValues.reason,
        );

        if (result.status) {
          showAlert.success(
            "Reagendada",
            "A consulta foi reagendada com sucesso.",
          );
          loadConsultations();
        } else {
          showAlert.error(
            "Erro",
            result.message || "Erro ao reagendar consulta",
          );
        }
      } catch (error) {
        showAlert.error("Erro", "Houve um erro ao processar sua solicitação.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleViewReason = (consultation: Consultation) => {
    const title =
      consultation.status === "Cancelado"
        ? "Motivo do Cancelamento"
        : consultation.status === "Reagendado"
          ? "Motivo do Reagendamento"
          : "Observações";

    MySwal.fire({
      title,
      html: `<p style="text-align: left; white-space: pre-wrap;">${
        consultation.cancellationReason || "Nenhum motivo registrado."
      }</p>`,
      icon: "info",
      confirmButtonText: "Fechar",
      confirmButtonColor: "#1976d2",
    });
  };

  // Status helpers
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
    <div style={{ maxWidth: "1200px", margin: "40px auto", padding: "0 20px" }}>
      {/* Breadcrumb / Back */}
      <BackButton />

      <HeaderContainer>
        <h2 style={{ color: theme.colors.text }}>Consultas</h2>
        <Link to="/psicologa/agendar">
          <Button
            variant="secondary"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              justifyContent: "center",
            }}
          >
            <Plus size={18} /> Nova Consulta
          </Button>
        </Link>
      </HeaderContainer>

      <FilterAccordionContainer>
        <FilterToggle
          $isOpen={isFilterOpen}
          onClick={() => setIsFilterOpen(!isFilterOpen)}
        >
          <Filter size={18} />
          {isFilterOpen ? "Ocultar Filtros" : "Filtro"}
          {isFilterOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </FilterToggle>

        <FilterContent $isOpen={isFilterOpen}>
          <FiltersRow>
            <SearchWrapper>
              <Search size={20} />
              <input
                type="text"
                placeholder="Buscar por paciente..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </SearchWrapper>

            <StatusFilterGroup>
              <FilterLabel>Status:</FilterLabel>
              <StatusBadgeFilter
                $active={statusFilters.includes("Agendado")}
                $color="#e67e22"
                onClick={() => toggleStatusFilter("Agendado")}
              >
                Agendados
              </StatusBadgeFilter>
              <StatusBadgeFilter
                $active={statusFilters.includes("Finalizado")}
                $color="#2e7d32"
                onClick={() => toggleStatusFilter("Finalizado")}
              >
                Finalizados
              </StatusBadgeFilter>
              <StatusBadgeFilter
                $active={statusFilters.includes("Cancelado")}
                $color="#c62828"
                onClick={() => toggleStatusFilter("Cancelado")}
              >
                Cancelados
              </StatusBadgeFilter>
              <StatusBadgeFilter
                $active={statusFilters.includes("Reagendado")}
                $color="#9b59b6"
                onClick={() => toggleStatusFilter("Reagendado")}
              >
                Reagendados
              </StatusBadgeFilter>
              <StatusBadgeFilter
                $active={statusFilters.includes("Pendente")}
                $color="#1976d2"
                onClick={() => toggleStatusFilter("Pendente")}
              >
                Pendentes
              </StatusBadgeFilter>
            </StatusFilterGroup>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <DateFilterWrapper>
                <CalendarIcon size={18} />
                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => {
                    setDateFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                />
                {dateFilter && (
                  <X
                    size={16}
                    style={{ cursor: "pointer" }}
                    onClick={() => setDateFilter("")}
                  />
                )}
              </DateFilterWrapper>
              <TodayButton
                onClick={() => {
                  const today = new Date().toISOString().split("T")[0];
                  setDateFilter(today);
                  setCurrentPage(1);
                }}
              >
                Hoje
              </TodayButton>
            </div>

            {(searchTerm || statusFilters.length > 0 || dateFilter) && (
              <Button
                variant="outline"
                onClick={clearFilters}
                style={{ fontSize: "0.85rem" }}
              >
                Limpar Filtros
              </Button>
            )}
          </FiltersRow>
        </FilterContent>
      </FilterAccordionContainer>

      {loading ? (
        <LoadingSpinner size="50px" />
      ) : filteredConsultations.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "40px",
            backgroundColor: theme.colors.card,
            borderRadius: "12px",
            border: `1px solid ${theme.colors.border}`,
          }}
        >
          <p style={{ color: theme.colors.gray }}>
            Nenhuma consulta encontrada.
          </p>
        </div>
      ) : (
        <Table>
          <Thead>
            <Tr>
              <Th>ID</Th>
              <Th>Paciente</Th>
              <Th>Data e Hora</Th>
              <Th>Status</Th>
              <Th>Ações</Th>
            </Tr>
          </Thead>
          <Tbody>
            {currentConsultations.map((consultation) => {
              const isExpanded = expandedActions.includes(consultation.id);
              const isActive =
                consultation.status === "Agendado" ||
                consultation.status === "Reagendado" ||
                consultation.status === "scheduled";

              const ActionButtons = () => (
                <>
                  <div
                    onClick={() =>
                      navigate(`/psicologa/chat/${consultation.id}`, {
                        state: { consultationId: consultation.id },
                      })
                    }
                    style={{ cursor: "pointer" }}
                  >
                    <ResponsiveActionButton variant="accent">
                      <MessageCircle size={18} />
                      <ButtonText>Chat</ButtonText>
                    </ResponsiveActionButton>
                  </div>

                  {isActive && (
                    <>
                      <div
                        onClick={() => handleFinalize(consultation)}
                        style={{ cursor: "pointer" }}
                      >
                        <ResponsiveActionButton
                          variant="primary"
                          style={{
                            backgroundColor: "#2e7d32",
                            color: "white",
                          }}
                        >
                          <CheckCircle size={18} />
                          <ButtonText style={{ marginLeft: 0 }}>
                            Finalizar
                          </ButtonText>
                        </ResponsiveActionButton>
                      </div>

                      <div
                        onClick={() => handleReschedule(consultation)}
                        style={{ cursor: "pointer" }}
                      >
                        <ResponsiveActionButton
                          variant="primary"
                          style={{
                            backgroundColor: "#9b59b6",
                            color: "white",
                          }}
                        >
                          <RefreshCw size={18} />
                          <ButtonText style={{ marginLeft: 0 }}>
                            Reagendar
                          </ButtonText>
                        </ResponsiveActionButton>
                      </div>

                      <div
                        onClick={() => handleCancel(consultation)}
                        style={{ cursor: "pointer" }}
                      >
                        <ResponsiveActionButton
                          variant="primary"
                          style={{
                            backgroundColor: "#c62828",
                            color: "white",
                          }}
                        >
                          <XCircle size={18} />
                          <ButtonText style={{ marginLeft: 0 }}>
                            Cancelar
                          </ButtonText>
                        </ResponsiveActionButton>
                      </div>
                    </>
                  )}

                  {/* Ver Motivo button for Finalizado, Cancelado, Reagendado */}
                  {(consultation.status === "Finalizado" ||
                    consultation.status === "Cancelado" ||
                    consultation.status === "Reagendado") &&
                    consultation.cancellationReason && (
                      <div
                        onClick={() => handleViewReason(consultation)}
                        style={{ cursor: "pointer" }}
                      >
                        <ResponsiveActionButton
                          variant="primary"
                          style={{
                            backgroundColor: "#1976d2",
                            color: "white",
                          }}
                        >
                          <FileText size={18} />
                          <ButtonText style={{ marginLeft: 0 }}>
                            Ver Motivo
                          </ButtonText>
                        </ResponsiveActionButton>
                      </div>
                    )}

                  {/* Cadastrar/Editar Feedback button for Finalizado */}
                  {consultation.status === "Finalizado" && (
                    <div
                      onClick={() =>
                        navigate(`/psicologa/feedback`, {
                          state: { consultationId: consultation.id },
                        })
                      }
                      style={{ cursor: "pointer" }}
                    >
                      <ResponsiveActionButton
                        variant="primary"
                        style={{
                          backgroundColor: consultation.feedBack
                            ? "#ffc107"
                            : "#1976d2",
                          color: "white",
                        }}
                      >
                        <Edit size={18} />
                        <ButtonText style={{ marginLeft: 0 }}>
                          {consultation.feedBack
                            ? "Editar Feedback"
                            : "Cadastrar Feedback"}
                        </ButtonText>
                      </ResponsiveActionButton>
                    </div>
                  )}
                </>
              );

              return (
                <Tr key={consultation.id}>
                  <Td data-label="ID">#{consultation.id}</Td>
                  <Td data-label="Paciente" style={{ fontWeight: "500" }}>
                    {consultation.patient?.name || "Paciente Desconhecido"}
                  </Td>
                  <Td data-label="Data e Hora">
                    {new Date(consultation.scheduledAt).toLocaleDateString(
                      "pt-BR",
                    )}{" "}
                    às{" "}
                    {new Date(consultation.scheduledAt).toLocaleTimeString(
                      "pt-BR",
                      { hour: "2-digit", minute: "2-digit" },
                    )}
                  </Td>
                  <Td data-label="Status">
                    <span
                      style={{
                        backgroundColor:
                          getStatusColor(consultation.status) + "20",
                        color: getStatusColor(consultation.status),
                        padding: "4px 8px",
                        borderRadius: "12px",
                        fontSize: "0.85rem",
                        fontWeight: "600",
                      }}
                    >
                      {getStatusLabel(consultation.status)}
                    </span>
                  </Td>
                  <Td data-label="Ações">
                    {/* Desktop Actions */}
                    <DesktopActions>
                      <ActionButtons />
                    </DesktopActions>

                    {/* Mobile Accordion */}
                    <ActionAccordionContainer>
                      <AccordionToggle
                        $isExpanded={isExpanded}
                        onClick={() => toggleAccordion(consultation.id)}
                      >
                        Ações{" "}
                        {isExpanded ? (
                          <ChevronUp size={18} />
                        ) : (
                          <ChevronDown size={18} />
                        )}
                      </AccordionToggle>
                      <AccordionContent $isExpanded={isExpanded}>
                        <ActionButtons />
                      </AccordionContent>
                    </ActionAccordionContainer>
                  </Td>
                </Tr>
              );
            })}
          </Tbody>
        </Table>
      )}

      {/* Pagination component would go here */}
    </div>
  );
}
