import React, { useState } from "react";
import styled from "styled-components";
import { Database, Download, Cloud, Info } from "lucide-react";
import { Button } from "../../../components/button/Button";
import { theme } from "../../../styles/theme";
import { BackButton } from "../../../components/backButton";

const Container = styled.div`
  padding: 40px;
  max-width: 1000px;
  margin: 0 auto;
`;

const Header = styled.div`
  margin-bottom: 40px;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2rem;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 8px;
`;

const Subtitle = styled.p`
  color: ${(props) => props.theme.colors.gray};
  font-size: 1.1rem;
`;

const BackupCard = styled.div`
  background: ${(props) => props.theme.colors.card || "white"};
  border-radius: 16px;
  padding: 32px;
  box-shadow: ${(props) => props.theme.shadow};
  display: flex;
  flex-direction: column;
  gap: 24px;
  border: 1px solid ${(props) => props.theme.colors.border};
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-top: 40px;
`;

const InfoCard = styled.div`
  background: ${(props) => props.theme.colors.light};
  border-radius: 12px;
  padding: 24px;
  display: flex;
  gap: 16px;
  align-items: flex-start;
`;

export default function AdminBackup() {
  const [loading, setLoading] = useState(false);

  const handleBackup = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:3000/admin/backup/export",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) throw new Error("Falha no download");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `backup-sistema-${new Date().toISOString().split("T")[0]}.json`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Erro ao baixar backup:", error);
      alert("Erro ao gerar backup. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <BackButton />
      <Header>
        <div
          style={{
            display: "inline-flex",
            padding: 16,
            background: theme.colors.light,
            borderRadius: "50%",
            marginBottom: 16,
            color: theme.colors.primary,
          }}
        >
          <Database size={48} />
        </div>
        <Title>Sistema e Backups</Title>
        <Subtitle>
          Gerencie a segurança e integridade dos dados da plataforma.
        </Subtitle>
      </Header>

      <BackupCard>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h3 style={{ fontSize: "1.25rem", marginBottom: 8 }}>
              Backup Manual (Full Dump)
            </h3>
            <p style={{ color: theme.colors.gray }}>
              Exporte todos os dados (Usuários, Consultas, Prontuários) em
              formato JSON.
            </p>
          </div>
          <div style={{ minWidth: 200 }}>
            <Button fullWidth onClick={handleBackup} disabled={loading}>
              {loading ? (
                "Gerando..."
              ) : (
                <>
                  <Download size={18} style={{ marginRight: 8 }} /> Download
                  Agora
                </>
              )}
            </Button>
          </div>
        </div>

        <div
          style={{
            marginTop: 16,
            padding: 16,
            background: "#f8fafc",
            borderRadius: 8,
            fontSize: "0.9rem",
            color: "#64748b",
            border: "1px solid #e2e8f0",
          }}
        >
          <strong>Nota Técnica:</strong> O arquivo gerado contém dados sensíveis
          (LGPD). Armazene-o em local seguro e criptografado.
        </div>
      </BackupCard>

      <FeatureGrid>
        <InfoCard>
          <Cloud size={24} color={theme.colors.secondary} />
          <div>
            <h4 style={{ marginBottom: 4 }}>Backup Automático</h4>
            <p style={{ fontSize: "0.9rem", color: theme.colors.gray }}>
              O sistema realiza snapshots diários do banco de dados
              automaticamente às 03:00 AM. (Servidor)
            </p>
          </div>
        </InfoCard>

        <InfoCard>
          <Info size={24} color={theme.colors.accent} />
          <div>
            <h4 style={{ marginBottom: 4 }}>Logs de Sistema</h4>
            <p style={{ fontSize: "0.9rem", color: theme.colors.gray }}>
              Todas as ações administrativas ficam registradas para auditoria.
            </p>
          </div>
        </InfoCard>
      </FeatureGrid>
    </Container>
  );
}
