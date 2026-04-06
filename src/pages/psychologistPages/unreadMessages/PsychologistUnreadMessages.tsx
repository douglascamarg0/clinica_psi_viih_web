import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "styled-components";
import { Grid } from "../../clientPages/clientDashboard/styles"; // Reusing styles
import { MessageCircle, Calendar } from "lucide-react";
import chatService from "../../../services/chat/chat.service";
import { Card } from "../../../components/card/Card";
import { Button } from "../../../components/button/Button";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { BackButton } from "../../../components/backButton";

export default function PsychologistUnreadMessages() {
  const navigate = useNavigate();
  const theme = useTheme();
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
      navigate(`/psicologa/chat/${consultationId}`, {
        state: { consultationId },
      });
    } else if (directUserId) {
      navigate(`/psicologa/chat/${directUserId}`, {
        state: { patientId: directUserId, isDirect: true },
      });
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <BackButton />

      <h1 style={{ marginBottom: "32px", color: theme.colors.primary }}>
        Mensagens Não Lidas
      </h1>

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
        <div style={{ textAlign: "center", marginTop: "40px", color: theme.colors.gray }}>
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
                  <h3 style={{ margin: 0, fontSize: "1.1rem", color: theme.colors.text }}>
                    {chat.otherPartyName}
                  </h3>
                  <span style={{ fontSize: "0.9rem", color: theme.colors.gray }}>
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
                    color: theme.colors.gray,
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
    </div>
  );
}
