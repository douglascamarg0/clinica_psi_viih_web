import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "styled-components";
import {
  UserPlus,
  User,
  Stethoscope,
  Mail,
  Lock,
} from "lucide-react";
import {
  Container,
  Title,
  Section,
  SectionTitle,
  Grid,
  FormGroup,
  Label,
  Input,
  Select,
  RoleCheckboxGroup,
  RoleCheckbox,
} from "./styles";
import { Button } from "../../../components/button/Button";
import { BackButton } from "../../../components/backButton";
import { useAuth } from "../../../context/authContext/AuthContext";
import usersService, {
  CreateUserDto,
} from "../../../services/users/users.service";
import psychologistsPatientsService from "../../../services/psychologistsPatients/psychologistsPatients.service";
import { showAlert } from "../../../utils/sweetAlert";

interface PsychologistOption {
  id: number;
  name: string;
}

export default function AdminUserRegistration() {
  const { user: currentUser } = useAuth();
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [psychologists, setPsychologists] = useState<PsychologistOption[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<CreateUserDto>({
    name: "",
    email: "",
    password: "",
    roles: ["pacient"],
    psychologistId: undefined,
  });

  useEffect(() => {
    const editUser = (location.state as any)?.editUser;
    const editPatient = (location.state as any)?.editPatient;
    const userToEdit = editUser || editPatient;
    
    if (userToEdit) {
      setFormData({
        name: userToEdit.name || "",
        email: userToEdit.email || "",
        password: "",
        roles: userToEdit.roles || [userToEdit.role] || ["pacient"],
        psychologistId: undefined,
      });
      setIsEditing(true);
      
      // Load patient's psychologist if patient role
      const userRoles = userToEdit.roles || [userToEdit.role] || [];
      if (userRoles.includes("pacient")) {
        loadPatientPsychologist(userToEdit.id);
      }
    }

    if (currentUser?.role === "admin") {
      loadPsychologists();
    }

    if (currentUser?.role === "psychologist") {
      setFormData((prev) => ({ ...prev, roles: ["pacient"] }));
    }
  }, [currentUser, location.state]);

  const loadPatientPsychologist = async (patientId: number) => {
    try {
      const response = await psychologistsPatientsService.findByPatient(patientId);
      if (response.status && response.data && response.data.length > 0) {
        setFormData((prev) => ({
          ...prev,
          psychologistId: response.data?.[0]?.psychologist?.id,
        }));
      }
    } catch (error) {
      console.error("Error loading patient psychologist:", error);
    }
  };

  const loadPsychologists = async () => {
    try {
      const response = await usersService.findByRole("psicologa");
      if (response.status && response.data) {
        // Mapeia para pegar o ID da entidade Psychologist (não o ID do User)
        // No backend, a relação enviada é do User com a relação 'patient' ou 'psychologist'
        // Mas o findByRole do backend retorna o User[] com a relação.
        // Precisamos do ID da tabela 'psychologists'

        const options = response.data
          .map((u: any) => ({
            id: u.psychologist?.id || u.id, // Fallback se não vier a relação correta
            name: u.name,
          }))
          .filter((o) => o.id);

        setPsychologists(options);
      }
    } catch (error) {
      console.error("Error loading psychologists:", error);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "psychologistId" ? Number(value) : value,
    }));
  };

  const handleRoleChange = (role: "pacient" | "psicologa" | "admin") => {
    setFormData((prev) => {
      const currentRoles = prev.roles || [];
      if (currentRoles.includes(role)) {
        return { ...prev, roles: currentRoles.filter((r) => r !== role) };
      } else {
        return { ...prev, roles: [...currentRoles, role] };
      }
    });
  };

  const isAdmin = currentUser?.role === "admin";
  const isPsychologist = currentUser?.role === "psychologist";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const editUser = (location.state as any)?.editUser;
      const editPatient = (location.state as any)?.editPatient;
      const userToEdit = editUser || editPatient;
      
      if (isEditing && userToEdit) {
        const response = await usersService.update(userToEdit.id, {
          name: formData.name,
          email: formData.email,
          roles: formData.roles,
        });
        
        if (response.status) {
          // Handle psychologist-patient link for patients
          const userRoles = formData.roles || [];
          if (userRoles.includes("pacient") && formData.psychologistId) {
            try {
              // Check existing link
              const existingLink = await psychologistsPatientsService.findByPatient(userToEdit.id);
              if (existingLink.status && existingLink.data && existingLink.data.length > 0) {
                // Update existing link
                const linkId = existingLink.data[0]?.id;
                if (linkId && existingLink.data[0]?.psychologist?.id !== formData.psychologistId) {
                  await psychologistsPatientsService.remove(linkId);
                  await psychologistsPatientsService.create({
                    patientId: userToEdit.id,
                    psychologistId: formData.psychologistId,
                  });
                }
              } else {
                // Create new link
                await psychologistsPatientsService.create({
                  patientId: userToEdit.id,
                  psychologistId: formData.psychologistId,
                });
              }
            } catch (linkError) {
              console.error("Error updating patient link:", linkError);
            }
          }
          
          showAlert.success("Sucesso", "Usuário atualizado com sucesso!");
          navigate(isPsychologist ? "/psicologa/pacientes" : "/admin/usuarios");
        } else {
          showAlert.error(
            "Erro",
            response.message || "Erro ao atualizar usuário.",
          );
        }
      } else {
        const response = await usersService.create(formData);
        if (response.status) {
          showAlert.success("Sucesso", "Usuário cadastrado com sucesso!");
          setFormData({
            name: "",
            email: "",
            password: "",
            roles: ["pacient"],
            psychologistId: undefined,
          });
        } else {
          showAlert.error(
            "Erro",
            response.message || "Erro ao cadastrar usuário.",
          );
        }
      }
    } catch (error: any) {
      console.error("Error saving user:", error);
      showAlert.error(
        "Erro",
        error.response?.data?.message || "Erro ao conectar com o servidor.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <BackButton />

      <Title>
        {isEditing 
          ? "Editar Usuário" 
          : isAdmin ? "Administração de Usuários" : "Cadastrar Paciente"}
      </Title>

      <Section>
        <SectionTitle>
          <UserPlus size={20} /> {isEditing ? "Formuário de Edição" : "Formuário de Cadastro"}
        </SectionTitle>
        <p style={{ color: theme.colors.gray, marginBottom: "30px", fontSize: "0.95rem" }}>
          {isAdmin
            ? "Como administrador, você pode cadastrar psicólogas, pacientes e administradores. Um usuário pode ter múltiplos tipos. Ao cadastrar um paciente, você deve vinculá-lo a uma psicólogo."
            : "Cadastre um novo paciente. Ele será vinculado automaticamente ao seu perfil."}
        </p>

        <form onSubmit={handleSubmit}>
          <Grid>
            <FormGroup style={{ gridColumn: "span 2" }}>
              <Label>Nome Completo</Label>
              <div style={{ position: "relative" }}>
                <User
                  size={18}
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "12px",
                    color: theme.colors.gray,
                  }}
                />
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Nome do usuário"
                  style={{ paddingLeft: "40px" }}
                  required
                />
              </div>
            </FormGroup>

            <FormGroup>
              <Label>E-mail (Login)</Label>
              <div style={{ position: "relative" }}>
                <Mail
                  size={18}
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "12px",
                    color: theme.colors.gray,
                  }}
                />
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="email@exemplo.com"
                  style={{ paddingLeft: "40px" }}
                  required
                />
              </div>
            </FormGroup>

            <FormGroup>
              <Label>
                Senha {isEditing && "(opcional)"}
              </Label>
              <div style={{ position: "relative" }}>
                <Lock
                  size={18}
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: theme.colors.gray,
                  }}
                />
                <Input
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder={isEditing ? "Deixe em branco para manter" : "********"}
                  style={{ paddingLeft: "40px" }}
                  required={!isEditing}
                />
              </div>
            </FormGroup>

            {isAdmin && (
              <FormGroup>
                <Label>Tipo de Usuário</Label>
                <RoleCheckboxGroup>
                  <RoleCheckbox
                    type="button"
                    $active={!!formData.roles?.includes("pacient")}
                    $color="#2e7d32"
                    onClick={() => handleRoleChange("pacient")}
                  >
                    Paciente
                  </RoleCheckbox>
                  <RoleCheckbox
                    type="button"
                    $active={!!formData.roles?.includes("psicologa")}
                    $color="#7b1fa2"
                    onClick={() => handleRoleChange("psicologa")}
                  >
                    Psicóloga
                  </RoleCheckbox>
                  <RoleCheckbox
                    type="button"
                    $active={!!formData.roles?.includes("admin")}
                    $color="#1565c0"
                    onClick={() => handleRoleChange("admin")}
                  >
                    Administrador
                  </RoleCheckbox>
                </RoleCheckboxGroup>
              </FormGroup>
            )}

            {isAdmin && formData.roles?.includes("pacient") && (
              <FormGroup>
                <Label>Vincular à Psicóloga</Label>
                <div style={{ position: "relative" }}>
                  <Stethoscope
                    size={18}
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "12px",
                      color: theme.colors.gray,
                    }}
                  />
                  <Select
                    name="psychologistId"
                    value={formData.psychologistId || ""}
                    onChange={handleInputChange}
                    style={{ paddingLeft: "40px" }}
                    required
                  >
                    <option value="">Selecione uma psicóloga...</option>
                    {psychologists.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </Select>
                </div>
              </FormGroup>
            )}
          </Grid>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: "30px",
            }}
          >
            <Button type="submit" disabled={loading}>
              {loading ? "Processando..." : isEditing ? "Salvar Alterações" : "Cadastrar Usuário"}
            </Button>
          </div>
        </form>
      </Section>
    </Container>
  );
}
