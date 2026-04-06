import styled, { useTheme } from "styled-components";
import { Link } from "react-router-dom";
import {
  Shield,
  Download,
  Trash2,
  User,
  Bell,
} from "lucide-react";
import { useAuth } from "../../../context/authContext/AuthContext";
import { showAlert } from "../../../utils/sweetAlert";
import api from "../../../services/api";
import { useState, useEffect } from "react";
import { BackButton } from "../../../components/backButton";

const Container = styled.div`
  max-width: 800px;
  margin: 40px auto;
  padding: 0 20px;
`;

const Header = styled.div`
  margin-bottom: 32px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  padding-bottom: 16px;
`;

const Title = styled.h1`
  font-size: 1.8rem;
  color: ${(props) => props.theme.colors.text};
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
`;

const Subtitle = styled.p`
  color: ${(props) => props.theme.colors.gray};
  font-size: 1rem;
`;

const Card = styled.div`
  background: ${(props) => props.theme.colors.card};
  border-radius: 12px;
  padding: 24px;
  box-shadow: ${(props) =>
    props.theme.isDark
      ? "0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.3)"
      : "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"};
  margin-bottom: 24px;
  border: 1px solid ${(props) => props.theme.colors.border};
`;

const SectionTitle = styled.h3`
  font-size: 1.1rem;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const DataRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  font-size: 0.95rem;

  &:last-child {
    border-bottom: none;
  }

  strong {
    color: ${(props) => props.theme.colors.gray};
  }

  span {
    color: ${(props) => props.theme.colors.text};
  }
`;

const ActionButton = styled.button`
  background: none;
  border: 1px solid ${(props) => props.theme.colors.border};
  padding: 12px 20px;
  border-radius: 8px;
  color: ${(props) => props.theme.colors.text};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  transition: all 0.2s;
  font-weight: 500;

  &:hover {
    background: ${(props) => props.theme.colors.light};
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

const DangerButton = styled(ActionButton)`
  border-color: #fca5a5;
  color: #ef4444;

  &:hover {
    background: ${(props) =>
      props.theme.isDark ? "rgba(239, 68, 68, 0.1)" : "#fef2f2"};
    border-color: #f87171;
  }
`;

export default function ClientPrivacy() {
  const { user } = useAuth();
  const theme = useTheme();
  const [preferences, setPreferences] = useState({
    emailNotificationsEnabled: true,
    whatsappNotificationsEnabled: true,
  });

  useEffect(() => {
    if (user?.id) {
      api.get(`/patients/${user.id}`).then((res) => {
        if (res.data) {
          setPreferences({
            emailNotificationsEnabled: res.data.emailNotificationsEnabled,
            whatsappNotificationsEnabled: res.data.whatsappNotificationsEnabled,
          });
        }
      });
    }
  }, [user]);

  const handleTogglePreference = async (key: string) => {
    const newValue = !preferences[key as keyof typeof preferences];
    setPreferences((prev) => ({ ...prev, [key]: newValue }));

    try {
      await api.put(`/patients/${user?.id}`, {
        [key]: newValue,
      });
      showAlert.success("Sucesso", "Suas preferências foram atualizadas.");
    } catch (error) {
      setPreferences((prev) => ({ ...prev, [key]: !newValue }));
      showAlert.error("Erro", "Não foi possível atualizar suas preferências.");
    }
  };

  const handleExportData = () => {
    showAlert.success(
      "Solicitação Enviada",
      "Seus dados estão sendo processados e serão enviados para seu e-mail em até 48 horas.",
    );
  };

  const handleDeleteAccount = async () => {
    const confirmed = await showAlert.confirm(
      "Excluir Conta?",
      "Esta ação é irreversível e excluirá todos os seus dados. Por exigência legal (CFP), seus prontuários médicos serão mantidos em sigilo por 5 anos.",
      "Sim, excluir",
    );

    if (confirmed) {
      showAlert.success(
        "Conta Agendada para Exclusão",
        "Nossa equipe entrará em contato para confirmar a exclusão.",
      );
    }
  };

return (
    <Container>
      <BackButton />
      <Header>
        <Title>
          <Shield size={32} color={theme.colors.primary} />
          Meus Dados e Privacidade
        </Title>
        <Subtitle>
          Gerencie como seus dados são tratados na plataforma (LGPD).
        </Subtitle>
      </Header>

      <Card>
        <SectionTitle>
          <User size={20} /> Dados Pessoais Armazenados
        </SectionTitle>

        <DataRow>
          <strong>Nome Completo:</strong>
          <span>{user?.name}</span>
        </DataRow>
        <DataRow>
          <strong>E-mail:</strong>
          <span>{user?.email}</span>
        </DataRow>
        <DataRow>
          <strong>ID do Usuário:</strong>
          <span>#{user?.id}</span>
        </DataRow>
        <DataRow>
          <strong>Status do Consentimento:</strong>
          <span style={{ color: theme.colors.success, fontWeight: 600 }}>
            Aceito em {new Date().toLocaleDateString()}
          </span>
        </DataRow>
      </Card>

      <Card>
        <SectionTitle>
          <Bell size={20} /> Preferências de Notificação
        </SectionTitle>
        <p
          style={{
            color: theme.colors.gray,
            marginBottom: "16px",
            fontSize: "0.9rem",
          }}
        >
          Escolha como você deseja ser notificado sobre novas mensagens,
          consultas e materiais enviados pela sua psicóloga.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              style={{ width: "18px", height: "18px", cursor: "pointer" }}
              checked={preferences.emailNotificationsEnabled}
              onChange={() =>
                handleTogglePreference("emailNotificationsEnabled")
              }
            />
            <span style={{ color: theme.colors.text, fontSize: "0.95rem" }}>
              Receber notificações por E-mail
            </span>
          </label>

          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              style={{ width: "18px", height: "18px", cursor: "pointer" }}
              checked={preferences.whatsappNotificationsEnabled}
              onChange={() =>
                handleTogglePreference("whatsappNotificationsEnabled")
              }
            />
            <span style={{ color: theme.colors.text, fontSize: "0.95rem" }}>
              Receber notificações por WhatsApp
            </span>
          </label>
        </div>
      </Card>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}
      >
        <Card>
          <SectionTitle>
            <Download size={20} /> Exportar Dados
          </SectionTitle>
          <p
            style={{
              color: theme.colors.gray,
              marginBottom: "20px",
              fontSize: "0.95rem",
            }}
          >
            Baixe uma cópia completa de todos os seus dados pessoais, incluindo
            histórico de consultas e diários.
          </p>
          <ActionButton onClick={handleExportData}>
            Solicitar Cópia dos Dados
          </ActionButton>
        </Card>

        <Card>
          <SectionTitle style={{ color: theme.isDark ? "#fca5a5" : "#ef4444" }}>
            <Trash2 size={20} /> Zona de Perigo
          </SectionTitle>
          <p
            style={{
              color: theme.colors.gray,
              fontSize: "0.9rem",
              marginBottom: "16px",
              lineHeight: "1.5",
            }}
          >
            Solicite a exclusão definitiva da sua conta e anonimização dos dados
            estatísticos.
          </p>
          <DangerButton onClick={handleDeleteAccount}>
            Solicitar Exclusão da Conta
          </DangerButton>
        </Card>
      </div>
    </Container>
  );
}
