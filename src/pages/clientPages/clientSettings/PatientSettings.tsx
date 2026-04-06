import { useState, useEffect, useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  MapPin,
  Phone,
  Calendar,
  CheckCircle2,
  AlertCircle,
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
  GoogleConnection,
  Status,
} from "./styles";
import { Button } from "../../../components/button/Button";
import { useAuth } from "../../../context/authContext/AuthContext";
import { useTheme } from "styled-components";
import patientsService, {
  PatientSettings as ISettings,
} from "../../../services/patients/patients.service";
import { showAlert } from "../../../utils/sweetAlert";
import { BackButton } from "../../../components/backButton";

export default function PatientSettings() {
  const { user } = useAuth();
  const theme = useTheme();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<Partial<ISettings>>({
    cel: "",
    tel: "",
    whatsapp: "",
    cep: "",
    endereco: "",
    numResidencia: "",
    cidade: "",
    estado: "",
  });

  const loadSettings = useCallback(async () => {
    try {
      const response = await patientsService.getSettings(Number(user?.id));
      if (response.status && response.data) {
        setSettings(response.data);
      }
    } catch (error) {
      console.error("Error loading settings:", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      loadSettings();
    }

    if (searchParams.get("success") === "true") {
      showAlert.success("Sucesso", "Conta Google conectada com sucesso!");
    } else if (searchParams.get("error") === "true") {
      showAlert.error("Erro", "Erro ao conectar conta Google.");
    }
  }, [user, searchParams, loadSettings]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setSaving(true);
    try {
      const response = await patientsService.updateSettings(
        Number(user.id),
        settings,
      );
      if (response.status) {
        showAlert.success("Sucesso", "Configurações atualizadas com sucesso!");
      } else {
        showAlert.error(
          "Erro",
          response.message || "Erro ao salvar configurações.",
        );
      }
    } catch (error) {
      console.error("Error saving settings:", error);
      showAlert.error("Erro", "Erro ao conectar com o servidor.");
    } finally {
      setSaving(false);
    }
  };

  const handleGoogleConnect = async () => {
    try {
      const response = await patientsService.getGoogleAuthUrl();
      if (response.status && response.data?.url) {
        window.location.href = response.data.url;
      }
    } catch (error) {
      console.error("Error getting auth url:", error);
      showAlert.error("Erro", "Erro ao iniciar conexão com Google.");
    }
  };

  if (loading) return <Container>Carregando...</Container>;

return (
    <Container>
      <BackButton />

      <Title>Minhas Configurações</Title>

      <form onSubmit={handleSave}>
        <Section>
          <SectionTitle>
            <Calendar size={20} /> Integração Google Calendar
          </SectionTitle>
          <p
            style={{ color: theme.colors.gray, marginBottom: "20px", fontSize: "0.95rem" }}
          >
            Conecte sua conta do Google para que as consultas agendadas sejam
            inseridas automaticamente em sua agenda.
          </p>
          <GoogleConnection>
            <Status $connected={!!settings.googleRefreshToken}>
              {settings.googleRefreshToken ? (
                <>
                  <CheckCircle2 size={20} /> Conectado ao Google Calendar
                </>
              ) : (
                <>
                  <AlertCircle size={20} /> Google Calendar não conectado
                </>
              )}
            </Status>
            <Button
              type="button"
              variant={settings.googleRefreshToken ? "outline" : "primary"}
              onClick={handleGoogleConnect}
            >
              {settings.googleRefreshToken
                ? "Reconectar Conta"
                : "Conectar Google Account"}
            </Button>
          </GoogleConnection>
        </Section>

        <Section>
          <SectionTitle>
            <Phone size={20} /> Informações de Contato
          </SectionTitle>
          <p
            style={{ color: theme.colors.gray, marginBottom: "20px", fontSize: "0.95rem" }}
          >
            Mantenha seus dados atualizados para facilitar o contato com sua
            inúmer.
          </p>
          <Grid>
            <FormGroup>
              <Label>WhatsApp</Label>
              <Input
                name="whatsapp"
                value={settings.whatsapp || ""}
                onChange={handleInputChange}
                placeholder="Ex: 11999999999"
              />
            </FormGroup>
            <FormGroup>
              <Label>Celular</Label>
              <Input
                name="cel"
                value={settings.cel || ""}
                onChange={handleInputChange}
              />
            </FormGroup>
            <FormGroup>
              <Label>Telefone Fixo</Label>
              <Input
                name="tel"
                value={settings.tel || ""}
                onChange={handleInputChange}
              />
            </FormGroup>
          </Grid>
        </Section>

        <Section>
          <SectionTitle>
            <MapPin size={20} /> Endereço
          </SectionTitle>
          <Grid>
            <FormGroup>
              <Label>CEP</Label>
              <Input
                name="cep"
                value={settings.cep || ""}
                onChange={handleInputChange}
              />
            </FormGroup>
            <FormGroup style={{ gridColumn: "span 2" }}>
              <Label>Endereço Completo</Label>
              <Input
                name="endereco"
                value={settings.endereco || ""}
                onChange={handleInputChange}
              />
            </FormGroup>
            <FormGroup>
              <Label>Número / Complemento</Label>
              <Input
                name="numResidencia"
                value={settings.numResidencia || ""}
                onChange={handleInputChange}
              />
            </FormGroup>
            <FormGroup>
              <Label>Cidade</Label>
              <Input
                name="cidade"
                value={settings.cidade || ""}
                onChange={handleInputChange}
              />
            </FormGroup>
            <FormGroup>
              <Label>Estado</Label>
              <Input
                name="estado"
                value={settings.estado || ""}
                onChange={handleInputChange}
              />
            </FormGroup>
          </Grid>
        </Section>

        <div
          style={{ display: "flex", justifyContent: "flex-end", gap: "15px" }}
        >
          <Button type="submit" disabled={saving}>
            {saving ? "Salvando..." : "Salvar Alterações"}
          </Button>
        </div>
      </form>
    </Container>
  );
}
