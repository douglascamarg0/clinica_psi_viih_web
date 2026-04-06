import { useAuth } from "../../context/authContext/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import {
  Container,
  ProfileCard,
  ProfileHeader,
  AvatarWrapper,
  UserName,
  UserRole,
  InfoSection,
  InfoGroup,
  Label,
  Value,
  EditButtonWrapper,
} from "./styles";
import { UserCircle, Mail, Shield, Calendar } from "lucide-react";
import { BackButton } from "../../components/backButton";
import { Button } from "../../components/button/Button";

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  return (
    <Container>
      <div style={{ marginBottom: "20px" }}>
        <BackButton />
      </div>
      <ProfileCard>
        <ProfileHeader>
          <AvatarWrapper>
            <UserCircle size={80} />
          </AvatarWrapper>
          <UserName>{user.name}</UserName>
          <UserRole>
            {user.role === "psychologist" ? "Psicóloga" : "Paciente"}
          </UserRole>
        </ProfileHeader>

        <InfoSection>
          <InfoGroup>
            <Label>
              <Mail size={16} /> E-mail
            </Label>
            <Value>{user.email}</Value>
          </InfoGroup>

          <InfoGroup>
            <Label>
              <Calendar size={16} /> Membro desde
            </Label>
            <Value>
              {new Date(user.createdAt).toLocaleDateString("pt-BR")}
            </Value>
          </InfoGroup>

          <InfoGroup>
            <Label>
              <Shield size={16} /> Senha de Acesso (Access Step)
            </Label>
            <Value>
              {user.password_access_step
                ? "Configurada"
                : "Ainda não configurada"}
            </Value>
          </InfoGroup>
        </InfoSection>

        <EditButtonWrapper>
          <Button onClick={() => navigate("/perfil/editar")} fullWidth>
            Editar Perfil
          </Button>
        </EditButtonWrapper>
      </ProfileCard>
    </Container>
  );
}
