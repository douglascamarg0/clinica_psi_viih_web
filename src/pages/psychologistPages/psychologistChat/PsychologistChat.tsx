import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import {
  ChatContainer,
  Header,
  Title,
  MessagesContainer,
  Messages,
  MessageBubble,
  MessageContent,
  MessageStatus,
  MessageMeta,
  MessageTime,
  InputBar,
  ResponsiveSendButton,
  ButtonText,
  StyledTextArea,
  StatusBadge,
  HeaderInfo,
  VideoCallButton,
  BackLink,
} from "../../clientPages/clientChat/styles"; // Reusing styles for consistency
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
// import { StyledInput } from "../../../components/input/styles";
// import { StyledButton } from "../../../components/button/styles";
import {
  Send,
  Video,
  MessageCircle,
  MessageCircleOff,
  Check,
  CheckCheck,
} from "lucide-react";
// import { ExpandableMessage } from "../../../components/chat/ExpandableMessage";
import chatService, { ChatMessage } from "../../../services/chat/chat.service";
import consultationsService, {
  Consultation,
} from "../../../services/consultations/consultations.service";
import { useAuth } from "../../../context/authContext/AuthContext";
import usersService from "../../../services/users/users.service";
import { User } from "../../../services/auth/auth.service";
import { showAlert } from "../../../utils/sweetAlert";
import { Button } from "../../../components/button/Button";
import { useTheme } from "styled-components";
import { BackButton } from "../../../components/backButton";

export default function PsychologistChat() {
  const theme = useTheme();
  // const { id } = useParams();
  const location = useLocation();

  const consultationId = location.state?.consultationId as number | undefined;
  const patientId = location.state?.patientId as number | undefined;
  const { user } = useAuth();

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isOtherUserOnline, setIsOtherUserOnline] = useState(false);
  const [consultation, setConsultation] = useState<Consultation | null>(null);
  const [patient, setPatient] = useState<User | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (user && (consultationId || patientId)) {
      const token = localStorage.getItem("auth_token");
      const userIdNumber = Number(user.id);

      if (token) {
        chatService.connect(token);
        chatService.joinRoom(userIdNumber, consultationId);

        if (consultationId) {
          // Consultation Mode
          consultationsService
            .findOne(consultationId)
            .then((response) => {
              if (response.data) setConsultation(response.data);
            })
            .catch((err) => console.error("Error loading consultation:", err));

          chatService
            .getHistory(consultationId)
            .then((history) => {
              if (Array.isArray(history)) setMessages(history);
            })
            .catch((err) => console.error("Error history:", err))
            .finally(() =>
              chatService.markAsRead(userIdNumber, consultationId),
            );
        } else if (patientId) {
          // Direct Mode
          usersService.findOne(patientId).then((res) => {
            if (res.data) setPatient(res.data);
          });

          chatService
            .getDirectHistory(patientId)
            .then((history) => {
              if (Array.isArray(history)) setMessages(history);
            })
            .catch((err) => console.error("Error direct history:", err))
            .finally(() =>
              chatService.markAsRead(userIdNumber, undefined, patientId),
            );
        }

        chatService.onNewMessage((newMessage) => {
          const isRelevant = consultationId
            ? newMessage.consultationId === consultationId
            : newMessage.senderId === patientId ||
              newMessage.receiverId === patientId;

          if (isRelevant) {
            setMessages((prev) => [...prev, newMessage]);
            if (newMessage.senderId !== userIdNumber) {
              chatService.markAsRead(userIdNumber, consultationId, patientId);
            }
          }
        });

        chatService.onMessagesRead(
          ({ consultationId: cId, otherUserId, readBy }) => {
            const isRelevant = consultationId
              ? cId === consultationId
              : otherUserId === patientId;
            if (isRelevant && readBy !== userIdNumber) {
              setMessages((prev) =>
                prev.map((msg) => {
                  if (msg.senderId === userIdNumber && !msg.visualization) {
                    return { ...msg, visualization: true };
                  }
                  return msg;
                }),
              );
            }
          },
        );

        chatService.onActiveUsers((activeIds) => {
          const targetId = patientId || consultation?.patientId;
          const isOnline = activeIds.some((id) => id === targetId);
          setIsOtherUserOnline(isOnline);
        });

        chatService.onUserStatus(({ userId, status }) => {
          const targetId = patientId || consultation?.patientId;
          if (userId === targetId) {
            setIsOtherUserOnline(status === "online");
          }
        });
      }
    }

    return () => {
      chatService.offNewMessage();
      chatService.offActiveUsers();
      chatService.offUserStatus();
      chatService.offMessagesRead();
      chatService.disconnect();
    };
  }, [user, consultationId, patientId]);

  const handleSend = () => {
    if (!message.trim() || !user) return;

    if (consultationId && !consultation?.isChatEnabled) return;

    const userIdNumber = Number(user.id);
    const receiverId = patientId || consultation?.patientId;

    if (!receiverId) return;

    chatService.sendMessage(userIdNumber, receiverId, message, consultationId);
    setMessage("");
  };

  const handleToggleChat = async () => {
    if (!consultation || !consultationId) return;

    try {
      const newStatus = !consultation.isChatEnabled;
      const response = await consultationsService.toggleChat(
        consultationId as number,
        newStatus,
      );
      if (response.status && response.data) {
        setConsultation(response.data);
        showAlert.success(
          "Sucesso",
          `Chat ${newStatus ? "habilitado" : "desabilitado"} com sucesso.`,
        );
      } else {
        showAlert.error(
          "Erro",
          response.message || "Erro ao alterar status do chat.",
        );
      }
    } catch (error: any) {
      console.error("Error toggling chat:", error);
      showAlert.error(
        "Erro",
        error.message || "Erro ao alterar status do chat.",
      );
    }
  };

  const isChatAvailable =
    !consultationId ||
    consultation?.status === "Agendado" ||
    consultation?.status === "Reagendado";

  const formatTime = (date: Date) => {
    return format(date, "HH:mm", { locale: ptBR });
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const isToday = date.toDateString() === today.toDateString();
    return isToday ? "Hoje" : format(date, "dd 'de' MMMM", { locale: ptBR });
  };

  return (
    <ChatContainer>
      <Header>
        <HeaderInfo>
          <BackButton text="Voltar às consultas" />
          <Title>
            Chat com{" "}
            {consultation?.patient?.name || patient?.name || "Paciente"}
            <StatusBadge $online={isOtherUserOnline}>
              ● {isOtherUserOnline ? "Online" : "Offline"}
            </StatusBadge>
          </Title>
          {consultation && (
            <div
              style={{
                fontSize: "0.8rem",
                color: theme.colors.gray,
                marginTop: "2px",
              }}
            >
              Consulta de{" "}
              {new Date(consultation.scheduledAt).toLocaleDateString("pt-BR")}{" "}
              às{" "}
              {new Date(consultation.scheduledAt).toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          )}
        </HeaderInfo>

        <div style={{ display: "flex", gap: "8px" }}>
          <Button
            variant={consultation?.isChatEnabled ? "danger" : "accent"}
            onClick={handleToggleChat}
            disabled={
              !!(consultationId && !consultation?.isChatEnabled) ||
              !!(consultationId && !isChatAvailable)
            }
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              fontSize: "0.85rem",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            {consultation?.isChatEnabled ? (
              <>
                <MessageCircleOff size={18} />
                <span>Desabilitar Chat</span>
              </>
            ) : (
              <>
                <MessageCircle size={18} />
                <span>Habilitar Chat</span>
              </>
            )}
          </Button>

          {consultation?.meetLink && (
            <a
              href={consultation.meetLink}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
            >
              <VideoCallButton variant="secondary">
                <Video size={18} />
                <span>Entrar na chamada de vídeo</span>
              </VideoCallButton>
            </a>
          )}
        </div>
      </Header>

      <MessagesContainer>
        <Messages>
          {messages.map((msg, index) => {
            const msgDate = new Date(msg.createdAt);
            const prevMsgDate =
              index > 0 ? new Date(messages[index - 1].createdAt) : null;
            const showDate =
              index === 0 ||
              (prevMsgDate && formatDate(msgDate) !== formatDate(prevMsgDate));

            const userIdNumber = user ? Number(user.id) : 0;
            const isMe = msg.senderId === userIdNumber;
            const senderRole = isMe ? "psychologist" : "client"; // Inverted logic for Psychologist View
            // const senderName = isMe ? "Você" : "Paciente"; // SenderName component is removed

            return (
              <div key={msg.id}>
                {showDate && (
                  <div className="date-separator">{formatDate(msgDate)}</div>
                )}
                <MessageBubble $sender={senderRole}>
                  <MessageContent $sender={senderRole}>
                    {msg.content}
                  </MessageContent>
                  <MessageMeta>
                    <MessageTime>
                      {formatTime(new Date(msg.createdAt))}
                    </MessageTime>
                    {isMe && (
                      <MessageStatus $seen={!!msg.visualization}>
                        {msg.visualization ? (
                          <CheckCheck size={14} />
                        ) : (
                          <Check size={14} color={theme.colors.gray} />
                        )}
                      </MessageStatus>
                    )}
                  </MessageMeta>
                </MessageBubble>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </Messages>
      </MessagesContainer>

      <InputBar
        as="form"
        onSubmit={(e: any) => {
          e.preventDefault();
          handleSend();
        }}
      >
        <StyledTextArea
          placeholder={
            !isChatAvailable
              ? "Chat indisponível para esta consulta."
              : !consultation?.isChatEnabled
                ? "Chat desabilitado pela psicóloga."
                : "Digite sua mensagem..."
          }
          value={message}
          disabled={
            !!(consultationId && !consultation?.isChatEnabled) ||
            !!(consultationId && !isChatAvailable)
          }
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
            setMessage(e.target.value);
            const target = e.target;
            target.style.height = "auto";
            target.style.height = `${Math.min(target.scrollHeight, 120)}px`;
          }}
          onKeyDown={(e: React.KeyboardEvent<HTMLTextAreaElement>) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
              const target = e.target as HTMLTextAreaElement;
              target.style.height = "auto";
            }
          }}
          rows={1}
        />
        <ResponsiveSendButton
          type="submit"
          disabled={
            !message.trim() ||
            !!(consultationId && !consultation?.isChatEnabled) ||
            !!(consultationId && !isChatAvailable)
          }
        >
          <ButtonText>Enviar</ButtonText>
          <Send size={18} className="send-icon" />
        </ResponsiveSendButton>
      </InputBar>
    </ChatContainer>
  );
}
