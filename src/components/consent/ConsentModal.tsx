import { useState, useEffect } from "react";
import styled from "styled-components";
import { ShieldCheck } from "lucide-react";
import { Button } from "../button/Button";
import authService, { User } from "../../services/auth/auth.service";
import api from "../../services/api"; // We'll need a way to update the user consent

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  backdrop-filter: blur(5px);
`;

const Modal = styled.div`
  background: white;
  width: 90%;
  max-width: 600px;
  border-radius: 16px;
  padding: 32px;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  max-height: 90vh;
  overflow-y: auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 24px;
`;

const IconWrapper = styled.div`
  width: 64px;
  height: 64px;
  background: #f0fdf4;
  color: #16a34a;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
`;

const Title = styled.h2`
  font-size: 1.5rem;
  color: #1f2937;
  margin-bottom: 8px;
`;

const Text = styled.div`
  color: #4b5563;
  line-height: 1.6;
  font-size: 0.95rem;
  margin-bottom: 24px;
  background: #f9fafb;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  max-height: 300px;
  overflow-y: auto;

  p {
    margin-bottom: 12px;
  }

  ul {
    margin-bottom: 12px;
    padding-left: 20px;
  }
`;

const CheckContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  cursor: pointer;

  input {
    width: 20px;
    height: 20px;
    cursor: pointer;
  }

  label {
    font-size: 0.9rem;
    color: #374151;
    cursor: pointer;
    user-select: none;
  }
`;

export function ConsentModal() {
  const [show, setShow] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser && currentUser.consentGiven === false) {
      setUser(currentUser);
      setShow(true);
    }
  }, []);

  const handleAccept = async () => {
    if (!accepted) return;
    setLoading(true);

    try {
      // Assuming we have an endpoint to update user consent or profile
      // For now, we simulate needing an endpoint like PATCH /users/me or specifically for consent
      // We will assume PATCH /users/:id/consent or just general update
      // Since specific endpoint isn't built, let's create it or use update user generic
      // Let's rely on standard user update if possible, or build a specific one.
      // I'll assume we need to implement the backend endpoint for this specific action to be clean.

      // Temporary: Call a hypothetical endpoint
      await api.put(`/users/${user?.id}/consent`, {
        consentGiven: true,
        consentVersion: "v1.0",
      });

      // Update local storage
      if (user) {
        const updatedUser = { ...user, consentGiven: true };
        localStorage.setItem("auth_user", JSON.stringify(updatedUser));
      }

      setShow(false);
    } catch (error) {
      console.error("Erro ao aceitar termos:", error);
      alert("Ocorreu um erro ao salvar seu consentimento. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <Overlay>
      <Modal>
        <Header>
          <IconWrapper>
            <ShieldCheck size={32} />
          </IconWrapper>
          <Title>Termos de Uso e Privacidade</Title>
          <p style={{ color: "#6b7280" }}>
            Para continuar usando a plataforma, precisamos que você aceite
            nossos termos atualizados de acordo com a LGPD.
          </p>
        </Header>

        <Text>
          <p>
            <strong>1. Coleta de Dados:</strong> Coletamos dados pessoais (nome,
            e-mail, telefone) e dados sensíveis de saúde (prontuários, diários)
            estritamente para fins de atendimento psicológico.
          </p>
          <p>
            <strong>2. Sigilo Profissional:</strong> Todas as informações são
            protegidas por sigilo profissional, conforme o Código de Ética do
            Psicólogo.
          </p>
          <p>
            <strong>3. Armazenamento Seguro:</strong> Seus dados são armazenados
            em servidores seguros, com criptografia e acesso restrito apenas à
            psicóloga responsável.
          </p>
          <p>
            <strong>4. Seus Direitos (LGPD):</strong> Você tem direito a
            solicitar, a qualquer momento, o acesso, correção, anonimização ou
            exclusão dos seus dados, salvo os que devem ser mantidos por
            obrigação legal (Prontuários devem ser guardados por 5 anos pelo
            CFP).
          </p>
          <p>
            <strong>5. Uso da Plataforma:</strong> Ao utilizar este sistema,
            você concorda que as videochamadas e mensagens são ferramentas de
            suporte ao tratamento.
          </p>
        </Text>

        <CheckContainer onClick={() => setAccepted(!accepted)}>
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
          />
          <label>
            Li e concordo com os Termos de Uso e Política de Privacidade.
          </label>
        </CheckContainer>

        <Button
          fullWidth
          disabled={!accepted || loading}
          onClick={handleAccept}
          style={{ opacity: !accepted ? 0.6 : 1 }}
        >
          {loading ? "Salvando..." : "Confirmar e Continuar"}
        </Button>
      </Modal>
    </Overlay>
  );
}
