import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "styled-components";
import {
  Search,
  User as UserIcon,
  Mail,
  UserPlus,
  Shield,
  Heart,
  Brain,
  Edit2,
  Trash2,
  Power,
} from "lucide-react";
import usersService from "../../../services/users/users.service";
import { User as AuthUser } from "../../../services/auth/auth.service";
import { Table, Thead, Tbody, Tr, Th, Td } from "../../../components/table";
import { Button } from "../../../components/button/Button";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { BackButton } from "../../../components/backButton";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import {
  Container,
  Header,
  Title,
  FiltersContainer,
  SearchField,
  FilterSelect,
  StatusBadge,
  RoleBadge,
  ActionButtons,
  ActionButton,
} from "./styles";

const MySwal = withReactContent(Swal);

export default function AdminUsers() {
  const location = useLocation();
  const theme = useTheme();
  const navigate = useNavigate();
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const filterParam = params.get("filter");
    if (filterParam) {
      setRoleFilter(filterParam);
    }
    loadUsers();
  }, [location.search]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const result = await usersService.findAll();

      if (result.status && result.data) {
        setUsers(result.data);
      }
    } catch (error) {
      console.error("Erro ao carregar usuários:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (user: AuthUser) => {
    const action = user.isActive ? "desativar" : "ativar";
    const result = await MySwal.fire({
      title: `${action.charAt(0).toUpperCase() + action.slice(1)} usuário?`,
      text: `Tem certeza que deseja ${action} o usuário "${user.name}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Sim, ${action}`,
      cancelButtonText: "Cancelar",
      confirmButtonColor: theme.colors.primary,
    });

    if (result.isConfirmed) {
      try {
        await usersService.update(user.id, { isActive: !user.isActive });
        MySwal.fire({
          title: "Sucesso!",
          text: `Usuário ${action === "ativar" ? "ativado" : "desativado"} com sucesso.`,
          icon: "success",
          confirmButtonColor: theme.colors.primary,
        });
        loadUsers();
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

  const handleDelete = async (user: AuthUser) => {
    const result = await MySwal.fire({
      title: "Excluir usuário?",
      text: `Tem certeza que deseja excluir o usuário "${user.name}"? Esta ação não pode ser desfeita.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sim, excluir",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#ef4444",
    });

    if (result.isConfirmed) {
      try {
        await usersService.delete(user.id);
        MySwal.fire({
          title: "Sucesso!",
          text: "Usuário excluído com sucesso.",
          icon: "success",
          confirmButtonColor: theme.colors.primary,
        });
        loadUsers();
      } catch (error) {
        MySwal.fire({
          title: "Erro!",
          text: "Não foi possível excluir o usuário.",
          icon: "error",
          confirmButtonColor: theme.colors.primary,
        });
      }
    }
  };

  const handleEdit = (user: AuthUser) => {
    navigate("/admin/usuarios/cadastrar", {
      state: { editUser: user }
    });
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole = roleFilter === "all" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin":
        return <Shield size={16} />;
      case "psicologa":
        return <Brain size={16} />;
      default:
        return <Heart size={16} />;
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "admin":
        return "Admin";
      case "psicologa":
        return "Psicóloga";
      default:
        return "Paciente";
    }
  };

  const getAllRoles = (user: AuthUser) => {
    const roles = user.roles || (user.role ? [user.role] : []);
    return roles;
  };

  return (
    <Container>
      <BackButton />

      <Header>
        <Title>Gerenciar Usuários</Title>
        <Link to="/admin/usuarios/cadastrar">
          <Button>
            <UserPlus size={18} style={{ marginRight: 8 }} /> Novo Usuário
          </Button>
        </Link>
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
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="all">Todos os Tipos</option>
          <option value="pacient">Pacientes</option>
          <option value="psicologa">Psicólogas</option>
          <option value="admin">Administradores</option>
        </FilterSelect>
      </FiltersContainer>

      {loading ? (
        <LoadingSpinner size="50px" />
      ) : filteredUsers.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "40px",
            background: theme.colors.card,
            borderRadius: "8px",
            color: theme.colors.text,
          }}
        >
          <p>Nenhum usuário encontrado.</p>
        </div>
      ) : (
        <Table>
          <Thead>
            <Tr>
              <Th>ID</Th>
              <Th>Nome</Th>
              <Th>E-mail</Th>
              <Th>Tipo</Th>
              <Th>Status</Th>
              <Th>Ações</Th>
            </Tr>
          </Thead>
          <Tbody>
            {filteredUsers.map((user) => (
              <Tr key={user.id}>
                <Td data-label="ID">#{user.id}</Td>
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
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        background: theme.colors.primary + "20",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: theme.colors.primary,
                      }}
                    >
                      <UserIcon size={16} />
                    </div>
                    <span style={{ fontWeight: 600 }}>{user.name}</span>
                  </div>
                </Td>
                <Td data-label="E-mail">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      color: theme.colors.gray,
                    }}
                  >
                    <Mail size={14} /> {user.email}
                  </div>
                </Td>
                <Td data-label="Tipo">
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {getAllRoles(user).map((role, index) => (
                      <RoleBadge key={index} role={role}>
                        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                          {getRoleIcon(role)} {getRoleLabel(role)}
                        </span>
                      </RoleBadge>
                    ))}
                  </div>
                </Td>
                <Td data-label="Status">
                  <StatusBadge $isActive={user.isActive}>
                    {user.isActive ? "Ativo" : "Inativo"}
                  </StatusBadge>
                </Td>
                <Td data-label="Ações">
                  <ActionButtons>
                    <ActionButton
                      $variant="edit"
                      onClick={() => handleEdit(user)}
                      title="Editar"
                    >
                      <Edit2 size={16} />
                    </ActionButton>
                    <ActionButton
                      $variant={user.isActive ? "deactivate" : "activate"}
                      onClick={() => handleToggleStatus(user)}
                      title={user.isActive ? "Desativar" : "Ativar"}
                    >
                      <Power size={16} />
                    </ActionButton>
                    <ActionButton
                      $variant="delete"
                      onClick={() => handleDelete(user)}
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
