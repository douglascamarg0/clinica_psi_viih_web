import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import {
  Facebook,
  MapPin,
  Phone,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Moon,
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
import { BackButton } from "../../../components/backButton";
import psychologistsService, {
  PsychologistSettings as ISettings,
} from "../../../services/psychologists/psychologists.service";
import { showAlert } from "../../../utils/sweetAlert";

const Description = styled.p`
  color: ${(props) => props.theme.colors.gray};
  margin-bottom: 20px;
  font-size: 0.95rem;
`;

export default function PsychologistSettings() {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<Partial<ISettings>>({
    facebookUrl: "",
    instagramUrl: "",
    linkedinUrl: "",
    cel: "",
    tel: "",
    whatsapp: "",
    whatsappNumber: "",
    cep: "",
    endereco: "",
    numResidencia: "",
    cidade: "",
    estado: "",
    isAway: false,
    awayMessage: "",
  });

  useEffect(() => {
    loadSettings();

    if (searchParams.get("success") === "true") {
      showAlert.success("Sucesso", "Conta Google conectada com sucesso!");
    } else if (searchParams.get("error") === "true") {
      showAlert.error("Erro", "Erro ao conectar conta Google.");
    }
  }, [searchParams]);

  const loadSettings = async () => {
    try {
      const response = await psychologistsService.getSettings();
      if (response.status && response.data) {
        setSettings(response.data);
      }
    } catch (error) {
      console.error("Error loading settings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const response = await psychologistsService.updateSettings(settings);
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
      const response = await psychologistsService.getGoogleAuthUrl();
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

      <Title>Configurações da Psicóloga</Title>

      <form onSubmit={handleSave}>
        <Section>
          <SectionTitle>
            <Calendar size={20} /> Integração Google Calendar
          </SectionTitle>
          <Description>
            Conecte sua conta do Google para que as consultas agendadas sejam
            inseridas automaticamente em sua agenda e links do Google Meet sejam
            gerados.
          </Description>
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
            <Moon size={20} /> Disponibilidade & Chat
          </SectionTitle>
          <Description>
            Configure respostas automáticas para quando você estiver
            indisponível.
          </Description>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <input
                type="checkbox"
                id="isAway"
                name="isAway"
                checked={settings.isAway || false}
                onChange={(e) =>
                  setSettings((prev) => ({ ...prev, isAway: e.target.checked }))
                }
                style={{ width: 20, height: 20 }}
              />
              <Label htmlFor="isAway" style={{ margin: 0, cursor: "pointer" }}>
                Ativar "Modo Ausente" (Resposta Automática)
              </Label>
            </div>

            {settings.isAway && (
              <FormGroup>
                <Label>Mensagem de Ausência</Label>
                <Input
                  as="textarea"
                  name="awayMessage"
                  value={settings.awayMessage || ""}
                  onChange={(e: any) => handleInputChange(e)}
                  placeholder="Ex: Olá, no momento não posso responder. Em caso de emergência, ligue para..."
                  rows={3}
                  style={{ height: "auto", paddingTop: 12 }}
                />
              </FormGroup>
            )}
          </div>
        </Section>

        <Section>
          <SectionTitle>
            <Facebook size={20} /> Redes Sociais
          </SectionTitle>
          <Grid>
            <FormGroup>
              <Label>Facebook URL</Label>
              <Input
                name="facebookUrl"
                value={settings.facebookUrl || ""}
                onChange={handleInputChange}
                placeholder="https://facebook.com/seu-perfil"
              />
            </FormGroup>
            <FormGroup>
              <Label>Instagram URL</Label>
              <Input
                name="instagramUrl"
                value={settings.instagramUrl || ""}
                onChange={handleInputChange}
                placeholder="https://instagram.com/seu-perfil"
              />
            </FormGroup>
            <FormGroup>
              <Label>LinkedIn URL</Label>
              <Input
                name="linkedinUrl"
                value={settings.linkedinUrl || ""}
                onChange={handleInputChange}
                placeholder="https://linkedin.com/in/seu-perfil"
              />
            </FormGroup>
          </Grid>
        </Section>

        <Section>
          <SectionTitle>
            <Phone size={20} /> Contato Profissional
          </SectionTitle>
          <Grid>
            <FormGroup>
              <Label>WhatsApp (Para Link)</Label>
              <Input
                name="whatsappNumber"
                value={settings.whatsappNumber || ""}
                onChange={handleInputChange}
                placeholder="Ex: 5511999999999"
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
            <MapPin size={20} /> Endereço de Atendimento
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
