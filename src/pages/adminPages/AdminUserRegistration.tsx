import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  UserPlus,
  User,
  Shield,
  Stethoscope,
  Mail,
  Lock,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  Heart,
  AlertCircle,
  DollarSign,
} from "lucide-react";
import { BackButton } from "../../components/backButton";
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
  TextArea,
} from "./styles";
import { Button } from "../../components/button/Button";
import { useAuth } from "../../context/authContext/AuthContext";
import usersService, {
  CreateUserDto,
} from "../../services/users/users.service";
import { showAlert } from "../../utils/sweetAlert";
import { theme } from "../../styles/theme";

interface PsychologistOption {
  id: number;
  name: string;
}

export default function AdminUserRegistration() {
  const { user: currentUser, hasRole } = useAuth();
  const [loading, setLoading] = useState(false);
  const [psychologists, setPsychologists] = useState<PsychologistOption[]>([]);
  const [selectedRoles, setSelectedRoles] = useState<string[]>(["pacient"]);
  const [showPatientFields, setShowPatientFields] = useState(false);
  const [formData, setFormData] = useState<CreateUserDto>({
    name: "",
    email: "",
    password: "",
    role: "pacient",
    roles: ["pacient"],
    psychologistId: undefined,
    // Dados do paciente
    cel: "",
    tel: "",
    whatsapp: "",
    cep: "",
    endereco: "",
    numResidencia: "",
    cidade: "",
    estado: "",
    birthDate: "",
    occupation: "",
    maritalStatus: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    isUnderMedication: false,
    medicationDetails: "",
    therapyHistory: "",
    mainComplaint: "",
    sessionPrice: undefined,
    gender: "",
    observations: "",
  });

  const isAdmin = hasRole("admin");

  useEffect(() => {
    if (isAdmin) {
      loadPsychologists();
    }

    if (currentUser?.role === "psychologist") {
      setFormData((prev) => ({ ...prev, role: "pacient", roles: ["pacient"] }));
      setShowPatientFields(true);
    }
  }, [currentUser, isAdmin]);

  useEffect(() => {
    if (selectedRoles.includes("pacient")) {
      setShowPatientFields(true);
    } else if (!isAdmin) {
      setShowPatientFields(true);
    } else {
      setShowPatientFields(false);
    }
  }, [selectedRoles, isAdmin]);

  const loadPsychologists = async () => {
    try {
      const response = await usersService.findByRole("psicologa");
      if (response.status && response.data) {
        const options = response.data
          .map((u: any) => ({
            id: u.psychologist?.id || u.id,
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
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    let processedValue: any = value;

    if (type === "checkbox") {
      processedValue = (e.target as HTMLInputElement).checked;
    } else if (name === "psychologistId") {
      processedValue = value ? Number(value) : undefined;
    } else if (name === "sessionPrice") {
      processedValue = value ? Number(value) : undefined;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: processedValue,
    }));
  };

  const handleRoleChange = (role: string) => {
    let newRoles: string[];
    if (role === "pacient") {
      newRoles = ["pacient"];
    } else {
      if (selectedRoles.includes(role)) {
        newRoles = selectedRoles.filter(r => r !== role);
        if (newRoles.length === 0) newRoles = ["pacient"];
      } else {
        newRoles = [...selectedRoles.filter(r => r !== "pacient"), role];
      }
    }
    setSelectedRoles(newRoles);
    setFormData((prev) => ({
      ...prev,
      role: newRoles[0] as any,
      roles: newRoles as any,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const dataToSend = { ...formData };
      
      // Remove campos vazios ou undefined
      Object.keys(dataToSend).forEach((key) => {
        if (dataToSend[key as keyof CreateUserDto] === "" || dataToSend[key as keyof CreateUserDto] === undefined) {
          delete (dataToSend as any)[key];
        }
      });

      const response = await usersService.create(dataToSend);
      if (response.status) {
        showAlert.success("Sucesso", "Usuário cadastrado com sucesso!");
        setFormData({
          name: "",
          email: "",
          password: "",
          role: "pacient",
          roles: ["pacient"],
          psychologistId: undefined,
          cel: "",
          tel: "",
          whatsapp: "",
          cep: "",
          endereco: "",
          numResidencia: "",
          cidade: "",
          estado: "",
          birthDate: "",
          occupation: "",
          maritalStatus: "",
          emergencyContactName: "",
          emergencyContactPhone: "",
          isUnderMedication: false,
          medicationDetails: "",
          therapyHistory: "",
          mainComplaint: "",
          sessionPrice: undefined,
          gender: "",
          observations: "",
        });
        setSelectedRoles(["pacient"]);
      } else {
        showAlert.error(
          "Erro",
          response.message || "Erro ao cadastrar usuário."
        );
      }
    } catch (error: any) {
      console.error("Error creating user:", error);
      showAlert.error(
        "Erro",
        error.response?.data?.message || "Erro ao conectar com o servidor."
      );
    } finally {
      setLoading(false);
    }
  };

  const isPsychologist = currentUser?.role === "psychologist";

  return (
    <Container>
      <div style={{ marginBottom: "20px" }}>
        <BackButton />
      </div>

      <Title>
        {isAdmin ? "Administração de Usuários" : "Cadastrar Paciente"}
      </Title>

      <Section>
        <SectionTitle>
          <UserPlus size={20} /> Dados do Usuário
        </SectionTitle>
        <p style={{ color: theme.colors.gray, marginBottom: "30px", fontSize: "0.95rem" }}>
          {isAdmin
            ? "Como administrador, você pode cadastrar psicólogas e pacientes. Ao cadastrar um paciente, você deve vinculá-lo a uma inúmer."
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
                  placeholder="Nome completo do usuário"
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
              <Label>Senha Temporária</Label>
              <div style={{ position: "relative" }}>
                <Lock
                  size={18}
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "12px",
                    color: theme.colors.gray,
                  }}
                />
                <Input
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="********"
                  style={{ paddingLeft: "40px" }}
                  required
                />
              </div>
            </FormGroup>

            {isAdmin && (
              <FormGroup style={{ gridColumn: "span 2" }}>
                <Label>Tipo(s) de Usuário</Label>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={selectedRoles.includes("pacient")}
                      onChange={() => handleRoleChange("pacient")}
                      style={{ width: "18px", height: "18px" }}
                    />
                    <User size={16} /> Paciente
                  </label>
                  <label style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={selectedRoles.includes("psicologa")}
                      onChange={() => handleRoleChange("psicologa")}
                      style={{ width: "18px", height: "18px" }}
                    />
                    <Stethoscope size={16} /> Psicóloga
                  </label>
                  <label style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={selectedRoles.includes("admin")}
                      onChange={() => handleRoleChange("admin")}
                      style={{ width: "18px", height: "18px" }}
                    />
                    <Shield size={16} /> Administrador
                  </label>
                </div>
              </FormGroup>
            )}

            {isAdmin && selectedRoles.includes("pacient") && (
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
                  >
                    <option value="">Selecione uma inúmer...</option>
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

          {showPatientFields && (
            <>
              <div style={{ marginTop: "40px", marginBottom: "20px", borderTop: `1px solid ${theme.colors.border}`, paddingTop: "20px" }}>
                <SectionTitle>
                  <Heart size={20} /> Dados do Paciente (Opcional)
                </SectionTitle>
              </div>

              <Grid>
                <FormGroup>
                  <Label>Celular</Label>
                  <div style={{ position: "relative" }}>
                    <Phone
                      size={18}
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "12px",
                        color: theme.colors.gray,
                      }}
                    />
                    <Input
                      name="cel"
                      value={formData.cel}
                      onChange={handleInputChange}
                      placeholder="(00) 00000-0000"
                      style={{ paddingLeft: "40px" }}
                    />
                  </div>
                </FormGroup>

                <FormGroup>
                  <Label>Telefone Residencial</Label>
                  <div style={{ position: "relative" }}>
                    <Phone
                      size={18}
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "12px",
                        color: theme.colors.gray,
                      }}
                    />
                    <Input
                      name="tel"
                      value={formData.tel}
                      onChange={handleInputChange}
                      placeholder="(00) 0000-0000"
                      style={{ paddingLeft: "40px" }}
                    />
                  </div>
                </FormGroup>

                <FormGroup>
                  <Label>WhatsApp</Label>
                  <div style={{ position: "relative" }}>
                    <Phone
                      size={18}
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "12px",
                        color: theme.colors.gray,
                      }}
                    />
                    <Input
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleInputChange}
                      placeholder="(00) 00000-0000"
                      style={{ paddingLeft: "40px" }}
                    />
                  </div>
                </FormGroup>

                <FormGroup>
                  <Label>Data de Nascimento</Label>
                  <div style={{ position: "relative" }}>
                    <Calendar
                      size={18}
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "12px",
                        color: theme.colors.gray,
                      }}
                    />
                    <Input
                      name="birthDate"
                      type="date"
                      value={formData.birthDate}
                      onChange={handleInputChange}
                      style={{ paddingLeft: "40px" }}
                    />
                  </div>
                </FormGroup>

                <FormGroup>
                  <Label>Gênero</Label>
                  <Select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                  >
                    <option value="">Selecione...</option>
                    <option value="masculino">Masculino</option>
                    <option value="feminino">Feminino</option>
                    <option value="outro">Outro</option>
                    <option value="nao_informar">Prefiro não informar</option>
                  </Select>
                </FormGroup>

                <FormGroup>
                  <Label>Profissão</Label>
                  <div style={{ position: "relative" }}>
                    <Briefcase
                      size={18}
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "12px",
                        color: theme.colors.gray,
                      }}
                    />
                    <Input
                      name="occupation"
                      value={formData.occupation}
                      onChange={handleInputChange}
                      placeholder="Profissão/Ocupação"
                      style={{ paddingLeft: "40px" }}
                    />
                  </div>
                </FormGroup>

                <FormGroup>
                  <Label>Estado Civil</Label>
                  <Select
                    name="maritalStatus"
                    value={formData.maritalStatus}
                    onChange={handleInputChange}
                  >
                    <option value="">Selecione...</option>
                    <option value="solteiro">Solteiro(a)</option>
                    <option value="casado">Casado(a)</option>
                    <option value="divorciado">Divorciado(a)</option>
                    <option value="viuvo">Viúvo(a)</option>
                    <option value="uniao_estavel">União Estável</option>
                  </Select>
                </FormGroup>

                <FormGroup>
                  <Label>CEP</Label>
                  <div style={{ position: "relative" }}>
                    <MapPin
                      size={18}
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "12px",
                        color: theme.colors.gray,
                      }}
                    />
                    <Input
                      name="cep"
                      value={formData.cep}
                      onChange={handleInputChange}
                      placeholder="00000-000"
                      style={{ paddingLeft: "40px" }}
                    />
                  </div>
                </FormGroup>

                <FormGroup style={{ gridColumn: "span 2" }}>
                  <Label>Endereço</Label>
                  <div style={{ position: "relative" }}>
                    <MapPin
                      size={18}
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "12px",
                        color: theme.colors.gray,
                      }}
                    />
                    <Input
                      name="endereco"
                      value={formData.endereco}
                      onChange={handleInputChange}
                      placeholder="Rua, Avenida, etc."
                      style={{ paddingLeft: "40px" }}
                    />
                  </div>
                </FormGroup>

                <FormGroup>
                  <Label>Número</Label>
                  <Input
                    name="numResidencia"
                    value={formData.numResidencia}
                    onChange={handleInputChange}
                    placeholder="Número"
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Cidade</Label>
                  <Input
                    name="cidade"
                    value={formData.cidade}
                    onChange={handleInputChange}
                    placeholder="Cidade"
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Estado</Label>
                  <Input
                    name="estado"
                    value={formData.estado}
                    onChange={handleInputChange}
                    placeholder="Estado"
                  />
                </FormGroup>

                <FormGroup style={{ gridColumn: "span 2" }}>
                  <Label>Nome do Contato de Emergência</Label>
                  <Input
                    name="emergencyContactName"
                    value={formData.emergencyContactName}
                    onChange={handleInputChange}
                    placeholder="Nome de pessoa para contato em caso de emergência"
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Telefone de Emergência</Label>
                  <Input
                    name="emergencyContactPhone"
                    value={formData.emergencyContactPhone}
                    onChange={handleInputChange}
                    placeholder="(00) 00000-0000"
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Valor da Sessão (R$)</Label>
                  <div style={{ position: "relative" }}>
                    <DollarSign
                      size={18}
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "12px",
                        color: theme.colors.gray,
                      }}
                    />
                    <Input
                      name="sessionPrice"
                      type="number"
                      step="0.01"
                      value={formData.sessionPrice || ""}
                      onChange={handleInputChange}
                      placeholder="150.00"
                      style={{ paddingLeft: "40px" }}
                    />
                  </div>
                </FormGroup>

                <FormGroup style={{ gridColumn: "span 2" }}>
                  <Label>Queixa Principal</Label>
                  <TextArea
                    name="mainComplaint"
                    value={formData.mainComplaint}
                    onChange={handleInputChange}
                    placeholder="Descreva o motivo principal da busca pelo tratamento..."
                    rows={3}
                  />
                </FormGroup>

                <FormGroup style={{ gridColumn: "span 2" }}>
                  <Label>Histórico de Tratamentos Anteriores</Label>
                  <TextArea
                    name="therapyHistory"
                    value={formData.therapyHistory}
                    onChange={handleInputChange}
                    placeholder="Descreva tratamentos psicológicos ou psiquiátricos anteriores..."
                    rows={3}
                  />
                </FormGroup>

                <FormGroup style={{ gridColumn: "span 2" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <input
                      type="checkbox"
                      name="isUnderMedication"
                      checked={formData.isUnderMedication}
                      onChange={handleInputChange}
                      style={{ width: "18px", height: "18px" }}
                    />
                    <Label style={{ margin: 0 }}>Está fazendo uso de medicamentos?</Label>
                  </div>
                </FormGroup>

                {formData.isUnderMedication && (
                  <FormGroup style={{ gridColumn: "span 2" }}>
                    <Label>Quais medicamentos?</Label>
                    <TextArea
                      name="medicationDetails"
                      value={formData.medicationDetails}
                      onChange={handleInputChange}
                      placeholder="Liste os medicamentos e dosages..."
                      rows={2}
                    />
                  </FormGroup>
                )}

                <FormGroup style={{ gridColumn: "span 2" }}>
                  <Label>Observações</Label>
                  <TextArea
                    name="observations"
                    value={formData.observations}
                    onChange={handleInputChange}
                    placeholder="Observações adicionais sobre o paciente..."
                    rows={2}
                  />
                </FormGroup>
              </Grid>
            </>
          )}

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: "30px",
            }}
          >
            <Button type="submit" disabled={loading}>
              {loading ? "Processando..." : "Cadastrar Usuário"}
            </Button>
          </div>
        </form>
      </Section>
    </Container>
  );
}
