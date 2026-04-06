import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Container, Header, Title, Grid } from "../clientDashboard/styles";
import { MessageCircle, Calendar } from "lucide-react";
import { theme } from "../../../styles/theme";
import chatService from "../../../services/chat/chat.service";
import { Card } from "../../../components/card/Card";
import { Button } from "../../../components/button/Button";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { BackButton } from "../../../components/backButton";

export default function ClientUnreadMessages() {
  const navigate = useNavigate();
  const [unreadChats, setUnreadChats] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUnread();
  }, []);

  const loadUnread = async () => {
    try {
      setIsLoading(true);
      const chats = await chatService.getUnreadChats();
      setUnreadChats(chats);
    } catch (error) {
      console.error("Error loading unread chats", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenChat = (consultationId?: number, directUserId?: number) => {
    if (consultationId) {
      navigate(`/cliente/chat`, { state: { consultationId } });
    } else if (directUserId) {
      navigate(`/cliente/chat`, {
        state: { psychologistId: directUserId, isDirect: true },
      });
    }
  };

return (
    <Container>
      <BackButton />

      <Header>
        <Title>Mensagens Não Lidas</Title>
      </Header>

      {isLoading ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "40px",
          }}
        >
          <LoadingSpinner />
        </div>
      ) : unreadChats.length === 0 ? (
        <div style={{ textAlign: "center", marginTop: "40px", color: "#666" }}>
          <p>Você não tem novas mensagens.</p>
          <Link to="/dashboard">
            <Button style={{ marginTop: "16px" }}>Voltar</Button>
          </Link>
        </div>
      ) : (
        <Grid>
          {unreadChats.map((chat, idx) => (
            <Card key={chat.consultationId || chat.directUserId || idx}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "12px",
                }}
              >
                <MessageCircle size={24} color={theme.colors.accent} />
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.1rem" }}>
                    {chat.otherPartyName}
                  </h3>
                  <span style={{ fontSize: "0.9rem", color: "#666" }}>
                    {chat.unreadCount} nova(s) mensagem(ns){" "}
                    {chat.isDirect ? "(Chat Direto)" : ""}
                  </span>
                </div>
              </div>
              {chat.consultationDate && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "#666",
                    marginBottom: "16px",
                    fontSize: "0.9rem",
                  }}
                >
                  <Calendar size={16} />
                  <span>
                    Atendimento de{" "}
                    {new Date(chat.consultationDate).toLocaleDateString(
                      "pt-BR",
                    )}{" "}
                    às{" "}
                    {new Date(chat.consultationDate).toLocaleTimeString(
                      "pt-BR",
                      { hour: "2-digit", minute: "2-digit" },
                    )}
                  </span>
                </div>
              )}
              <Button
                fullWidth
                onClick={() =>
                  handleOpenChat(chat.consultationId, chat.directUserId)
                }
              >
                Ver Mensagens
              </Button>
            </Card>
          ))}
        </Grid>
      )}
    </Container>
  );
}
