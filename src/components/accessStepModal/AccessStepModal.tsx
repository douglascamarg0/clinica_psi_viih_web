import { useState } from "react";
import { useAuth } from "../../context/authContext/AuthContext";
import { Button } from "../button/Button";
import { useNavigate } from "react-router-dom";
import {
  ModalOverlay,
  ModalContainer,
  ModalTitle,
  ModalDescription,
  PasswordInput,
  ErrorMessage,
  CloseButton,
  FooterAction,
} from "./styles";
import { Shield, X } from "lucide-react";
import { useTheme } from "styled-components";

export const AccessStepModal = () => {
  const theme = useTheme();
  const { verifyAccessStep } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      setError("Por favor, insira sua senha de acesso.");
      return;
    }

    setLoading(true);
    setError("");

    const success = await verifyAccessStep(password);
    if (!success) {
      setError("Senha incorreta ou não configurada.");
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/dashboard");
  };

  return (
    <ModalOverlay>
      <ModalContainer style={{ position: "relative" }}>
        <CloseButton onClick={handleCancel}>
          <X size={24} />
        </CloseButton>

        <div
          style={{
            marginBottom: "20px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: `${theme.colors.primary}15`,
              padding: "20px",
              borderRadius: "50%",
              color: theme.colors.primary,
            }}
          >
            <Shield size={40} />
          </div>
        </div>
        <ModalTitle>Camada de Segurança</ModalTitle>
        <ModalDescription>
          Para acessar estas informações sensíveis, por favor insira sua{" "}
          <strong>Senha de Acesso Secundária</strong>.
        </ModalDescription>

        <form onSubmit={handleSubmit}>
          <PasswordInput
            type="password"
            placeholder="Digite sua senha de acesso"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
          />

          {error && <ErrorMessage>{error}</ErrorMessage>}

          <Button type="submit" fullWidth disabled={loading}>
            {loading ? "Validando..." : "Confirmar Acesso"}
          </Button>
        </form>

        <FooterAction onClick={handleCancel}>
          Voltar para o Dashboard
        </FooterAction>
      </ModalContainer>
    </ModalOverlay>
  );
};
