import { useEffect, useState } from "react";
import { BackButton } from "../../../components/backButton";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  User as UserIcon,
  Mail,
  Phone,
  UserPlus,
  FileText,
  Users,
  Edit2,
  Trash2,
  Power,
  FolderOpen,
} from "lucide-react";
import usersService from "../../../services/users/users.service";
import { User } from "../../../services/auth/auth.service";
import { useTheme } from "styled-components";
import { Table, Thead, Tbody, Tr, Th, Td } from "../../../components/table";
import { Button } from "../../../components/button/Button";
import {
  Container,
  Header,
  Title,
  FiltersContainer,
  SearchField,
  FilterSelect,
  StatusBadge,
  ActionButtons,
  ActionButton,
} from "./styles";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { EmptyState } from "../../../components/emptyState/EmptyState";

const MySwal = withReactContent(Swal);

export default function PsychologistClientList() {
  const theme = useTheme();
  const navigate = useNavigate();
  const [patients, setPatients] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      const result = await usersService.findByRole("pacient");
      if (result.status && result.data) {
        setPatients(result.data);
      }
    } catch (error) {
      console.error("Erro ao carregar pacientes:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleShowDetails = (patient: User) => {
    const p = patient.patient;

    MySwal.fire({
      title: `<span style="color: ${theme.colors.primary}">${patient.name}</span>`,
      html: `
        <div style="text-align: left; font-size: 0.9rem; max-height: 400px; overflow-y: auto; padding-right: 10px;">
          <div style="margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 10px;">
            <h4 style="margin: 0 0 10px 0; color: #666;"><i class="lucide-phone"></i> Contato</h4>
            <p><b>E-mail:</b> ${patient.email}</p>
            <p><b>Celular:</b> ${p?.cel || "Não informado"}</p>
            <p><b>Telefone:</b> ${p?.tel || "Não informado"}</p>
            <p><b>WhatsApp:</b> ${p?.whatsapp || "Não informado"}</p>
          </div>

          <div style="margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 10px;">
            <h4 style="margin: 0 0 10px 0; color: #666;"><i class="lucide-map-pin"></i> Endereço</h4>
            <p><b>Endereço:</b> ${p?.endereco || "Não informado"}, ${
              p?.numResidencia || ""
            }</p>
            <p><b>Cidade/Estado:</b> ${p?.cidade || "Não informada"}/${
              p?.estado || "??"
            }</p>
            <p><b>CEP:</b> ${p?.cep || "Não informado"}</p>
          </div>

          <div style="margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 10px;">
            <h4 style="margin: 0 0 10px 0; color: #666;"><i class="lucide-user"></i> Dados Pessoais</h4>
            <p><b>Data de Nasc.:</b> ${
              p?.birthDate
                ? new Date(p.birthDate).toLocaleDateString("pt-BR")
                : "Não informada"
            }</p>
            <p><b>Profissão:</b> ${p?.occupation || "Não informada"}</p>
            <p><b>Estado Civil:</b> ${p?.maritalStatus || "Não informado"}</p>
          </div>

          <div style="margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 10px;">
            <h4 style="margin: 0 0 10px 0; color: #666;"><i class="lucide-heart"></i> Emergência</h4>
            <p><b>Contato:</b> ${p?.emergencyContactName || "Não informado"}</p>
            <p><b>Telefone:</b> ${
              p?.emergencyContactPhone || "Não informado"
            }</p>
          </div>

          <div>
            <h4 style="margin: 0 0 10px 0; color: #666;"><i class="lucide-message-square"></i> Histórico Clínico</h4>
            <p><b>Em uso de medicação?</b> ${
              p?.isUnderMedication ? "Sim" : "Não"
            }</p>
            ${
              p?.isUnderMedication
                ? `<p><b>Detalhes:</b> ${p.medicationDetails}</p>`
                : ""
            }
            <p><b>Histórico de Terapia:</b> ${
              p?.therapyHistory || "Não informado"
            }</p>
            <p><b>Queixa Principal:</b> ${
              p?.mainComplaint || "Não informada"
            }</p>
          </div>
        </div>
      `,
      confirmButtonText: "Fechar",
      confirmButtonColor: theme.colors.primary,
      width: "600px",
    });
  };

  const filteredPatients = patients.filter((patient) => {
    const matchesSearch =
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && patient.isActive) ||
      (statusFilter === "inactive" && !patient.isActive);

    return matchesSearch && matchesStatus;
  });

  const handleToggleStatus = async (patient: User) => {
    const action = patient.isActive ? "desativar" : "ativar";
    const result = await MySwal.fire({
      title: `${action.charAt(0).toUpperCase() + action.slice(1)} paciente?`,
      text: `Tem certeza que deseja ${action} o paciente "${patient.name}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Sim, ${action}`,
      cancelButtonText: "Cancelar",
      confirmButtonColor: theme.colors.primary,
    });

    if (result.isConfirmed) {
      try {
        await usersService.update(patient.id, { isActive: !patient.isActive });
        MySwal.fire({
          title: "Sucesso!",
          text: `Paciente ${action === "ativar" ? "ativado" : "desativado"} com sucesso.`,
          icon: "success",
          confirmButtonColor: theme.colors.primary,
        });
        loadPatients();
      } catch (error) {
        MySwal.fire({
          title: "Erro!",
          text: "Não foi possível realizar esta ação.",
          icon: "error",
          confirmButtonColor: theme.colors.primary,
        });
      }
    }
  };

  const handleDelete = async (patient: User) => {
    const result = await MySwal.fire({
      title: "Excluir paciente?",
      text: `Tem certeza que deseja excluir o paciente "${patient.name}"? Esta ação não pode ser desfeita.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sim, excluir",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#ef4444",
    });

    if (result.isConfirmed) {
      try {
        await usersService.delete(patient.id);
        MySwal.fire({
          title: "Sucesso!",
          text: "Paciente excluído com sucesso.",
          icon: "success",
          confirmButtonColor: theme.colors.primary,
        });
        loadPatients();
      } catch (error) {
        MySwal.fire({
          title: "Erro!",
          text: "Não foi possível excluir o paciente.",
          icon: "error",
          confirmButtonColor: theme.colors.primary,
        });
      }
    }
  };

  const handleEdit = (patient: User) => {
    navigate("/psicologa/pacientes/cadastrar", {
      state: { editPatient: patient }
    });
  };

  const handleViewMedicalRecord = (patient: User) => {
    navigate("/psicologa/pacientes/detalhes", {
      state: { patientId: patient.id }
    });
  };
 
  return (
    <Container>
      <BackButton />

      <Header>
        <Title style={{ color: theme.colors.text }}>Meus Pacientes</Title>
        <Button onClick={() => navigate("/psicologa/pacientes/cadastrar")}>
          <UserPlus size={18} style={{ marginRight: "8px" }} />
          Cadastrar Paciente
        </Button>
      </Header>

      <FiltersContainer>
        <SearchField>
          <Search size={20} />
          <input
            type="text"
            placeholder="Buscar por nome ou e-mail..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </SearchField>

        <FilterSelect
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">Todos os Status</option>
          <option value="active">Ativos</option>
          <option value="inactive">Desativados</option>
        </FilterSelect>
      </FiltersContainer>

      {loading ? (
        <LoadingSpinner size="50px" />
      ) : filteredPatients.length === 0 ? (
        <EmptyState
          icon={Users}
          title="Nenhum paciente encontrado"
          description="Você ainda não tem pacientes cadastrados com estes critérios."
          action={
            <Button onClick={() => navigate("/psicologa/pacientes/cadastrar")}>
              <UserPlus size={18} style={{ marginRight: "8px" }} />
              Cadastrar Paciente
            </Button>
          }
        />
      ) : (
        <Table>
          <Thead>
            <Tr>
              <Th>ID</Th>
              <Th>Nome</Th>
              <Th>Contato</Th>
              <Th>Status</Th>
              <Th>Ações</Th>
            </Tr>
          </Thead>
          <Tbody>
            {filteredPatients.map((patient) => (
              <Tr key={patient.id}>
                <Td data-label="ID">#{patient.id}</Td>
                <Td data-label="Nome">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <div
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        background: theme.colors.primary + "20",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: theme.colors.primary,
                      }}
                    >
                      <UserIcon size={20} />
                    </div>
                    <span style={{ fontWeight: 600 }}>{patient.name}</span>
                  </div>
                </Td>
                <Td data-label="Contato">
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "0.85rem",
                        color: theme.colors.gray,
                      }}
                    >
                      <Mail size={14} /> {patient.email}
                    </div>
                    {patient.patient?.cel && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          fontSize: "0.85rem",
                          color: theme.colors.gray,
                        }}
                      >
                        <Phone size={14} /> {patient.patient?.cel}
                      </div>
                    )}
                  </div>
                </Td>
                <Td data-label="Status">
                  <StatusBadge $isActive={patient.isActive}>
                    {patient.isActive ? "Ativo" : "Desativado"}
                  </StatusBadge>
                </Td>
                <Td data-label="Ações">
                  <ActionButtons>
                    <ActionButton
                      $variant="view"
                      onClick={() => handleViewMedicalRecord(patient)}
                      title="Prontuário"
                    >
                      <FolderOpen size={16} />
                    </ActionButton>
                    <ActionButton
                      $variant="edit"
                      onClick={() => handleEdit(patient)}
                      title="Editar"
                    >
                      <Edit2 size={16} />
                    </ActionButton>
                    <ActionButton
                      $variant={patient.isActive ? "deactivate" : "activate"}
                      onClick={() => handleToggleStatus(patient)}
                      title={patient.isActive ? "Desativar" : "Ativar"}
                    >
                      <Power size={16} />
                    </ActionButton>
                    <ActionButton
                      $variant="delete"
                      onClick={() => handleDelete(patient)}
                      title="Excluir"
                    >
                      <Trash2 size={16} />
                    </ActionButton>
                  </ActionButtons>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      )}
    </Container>
  );
}
