import { useState } from "react";
import { useAuth } from "../../context/authContext/AuthContext";
import {
  Container,
  ProfileCard,
  ProfileHeader,
  FormGroup,
  FormInput,
  Label,
  FormActions,
} from "./styles";
import { Button } from "../../components/button/Button";
import { Link, useNavigate } from "react-router-dom";
import usersService from "../../services/users/users.service";
import { showAlert } from "../../utils/sweetAlert";
import { BackButton } from "../../components/backButton";

export default function EditProfile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    password: "",
    password_access_step: "",
  });

  if (!user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const updateData: any = {
        name: formData.name,
        email: formData.email,
      };

      if (formData.password) updateData.password = formData.password;
      if (formData.password_access_step)
        updateData.password_access_step = formData.password_access_step;

      const result = await usersService.update(Number(user.id), updateData);

      if (result.status) {
        showAlert.success("Sucesso", "Perfil atualizado com sucesso!");
        // Forçamos um "login" silencioso para atualizar o contexto ou apenas voltamos
        // Como o logout/login recarrega tudo, talvez seja melhor apenas avisar o usuário
        // que as mudanças aparecerão no próximo login ou tentar atualizar o localStorage

        // Uma forma simples é pedir para logar novamente ou apenas navegar de volta
        navigate("/perfil");
        // Recarrega a página para garantir que os dados novos sejam buscados no próximo load do context
        window.location.reload();
      } else {
        showAlert.error("Erro", result.message || "Erro ao atualizar perfil");
      }
    } catch (error) {
      console.error("Erro ao atualizar perfil:", error);
      showAlert.error(
        "Erro",
        "Ocorreu um erro inesperado ao atualizar seu perfil.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <div style={{ marginBottom: "20px" }}>
        <BackButton />
      </div>
      <ProfileCard>
        <ProfileHeader>
          <h1>Editar Perfil</h1>
          <p>Mantenha seus dados atualizados e sua conta segura.</p>
        </ProfileHeader>

        <form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Nome Completo</Label>
            <FormInput
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Seu nome"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>E-mail</Label>
            <FormInput
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="seu@email.com"
              required
            />
          </FormGroup>

          <hr
            style={{
              margin: "30px 0",
              border: "0",
              borderTop: "1px solid #eee",
            }}
          />

          <FormGroup>
            <Label>
              Nova Senha de Login (deixe em branco para não alterar)
            </Label>
            <FormInput
              type="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              placeholder="Sua nova senha"
            />
          </FormGroup>

          <FormGroup>
            <Label>
              Nova Senha de Acesso / Access Step (deixe em branco para não
              alterar)
            </Label>
            <FormInput
              type="password"
              value={formData.password_access_step}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  password_access_step: e.target.value,
                })
              }
              placeholder="Sua nova senha secundária"
            />
          </FormGroup>

          <FormActions>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/perfil")}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Salvando..." : "Salvar Alterações"}
            </Button>
          </FormActions>
        </form>
      </ProfileCard>
    </Container>
  );
}
