import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  ChatContainer,
  Header,
  Title,
  MessagesContainer,
  Messages,
  MessageBubble,
  MessageMeta,
  MessageTime,
  InputBar,
  SenderName,
  ResponsiveSendButton,
  ButtonText,
  StatusBadge,
  HeaderInfo,
  VideoCallButton,
  BackLink,
} from "./styles";
import { useTheme } from "styled-components";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { StyledTextArea } from "./styles";
// import { StyledButton } from "../../../components/button/styles"; // Removed usage
import { Send, Video, Check, CheckCheck } from "lucide-react";
import { ExpandableMessage } from "../../../components/chat/ExpandableMessage";
import chatService, { ChatMessage } from "../../../services/chat/chat.service";
import consultationsService, {
  Consultation,
} from "../../../services/consultations/consultations.service";
import { useAuth } from "../../../context/authContext/AuthContext";
import { BackButton } from "../../../components/backButton";

export default function ClientChat() {
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  // Obtém o ID da consulta ou do psicólogo do state da navegação
  const consultationId = location.state?.consultationId as number | undefined;
  const psychologistId = location.state?.psychologistId as number | undefined;

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isOtherUserOnline, setIsOtherUserOnline] = useState(false);
  const [consultation, setConsultation] = useState<Consultation | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Redireciona se não houver ID da consulta nem do psicólogo
  useEffect(() => {
    if (!consultationId && !psychologistId) {
      navigate("/cliente/consultas");
    }
  }, [consultationId, psychologistId, navigate]);

  useEffect(() => {
    if (user && (consultationId || psychologistId)) {
      const token = localStorage.getItem("auth_token");
      const userIdNumber = Number(user.id);

      if (token) {
        chatService.connect(token);
        chatService.joinRoom(userIdNumber, consultationId);

        if (consultationId) {
          // Mode: Consultation Chat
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
            .catch((err) => console.error("Error loading history:", err))
            .finally(() =>
              chatService.markAsRead(userIdNumber, consultationId),
            );
        } else if (psychologistId) {
          // Mode: Direct Chat
          chatService
            .getDirectHistory(psychologistId)
            .then((history) => {
              if (Array.isArray(history)) setMessages(history);
            })
            .catch((err) => console.error("Error loading direct history:", err))
            .finally(() =>
              chatService.markAsRead(userIdNumber, undefined, psychologistId),
            );
        }

        // Listen for new messages
        chatService.onNewMessage((newMessage) => {
          // Verify if message belongs to this conversation
          const isRelevant = consultationId
            ? newMessage.consultationId === consultationId
            : newMessage.senderId === psychologistId ||
              newMessage.receiverId === psychologistId;

          if (isRelevant) {
            setMessages((prev) => [...prev, newMessage]);
            if (newMessage.senderId !== userIdNumber) {
              chatService.markAsRead(
                userIdNumber,
                consultationId,
                psychologistId,
              );
            }
          }
        });

        // Listen for read confirmations
        chatService.onMessagesRead(
          ({ consultationId: cId, otherUserId, readBy }) => {
            const isRelevant = consultationId
              ? cId === consultationId
              : otherUserId === psychologistId;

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
          const otherOnline = activeIds.some((id) => id !== userIdNumber);
          setIsOtherUserOnline(otherOnline);
        });

        chatService.onUserStatus(({ userId, status }) => {
          if (
            userId === psychologistId ||
            (consultation && userId === consultation.psychologistId)
          ) {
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
  }, [user, consultationId, psychologistId]);

  const handleSend = () => {
    if (!message.trim() || !user) return;

    if (consultationId && !consultation?.isChatEnabled) return;

    const userIdNumber = Number(user.id);
    const receiverId = psychologistId || consultation?.psychologistId;

    if (!receiverId) return;

    chatService.sendMessage(userIdNumber, receiverId, message, consultationId);
    setMessage("");
  };

  const isChatAvailable =
    !consultationId || // Se não for vinculado a consulta, está sempre disponível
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

  // if (!consultationId) {
  //   return null; // Evita renderizar se estiver redirecionando
  // }

  return (
    <ChatContainer>
      <Header>
        <HeaderInfo>
          <BackButton text="Voltar às consultas" />
          <Title>
            Chat com Dra. Vitória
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
            const senderRole = isMe ? "client" : "psychologist";
            const senderName = isMe ? "Você" : "Dra. Vitória";

            return (
              <div key={msg.id}>
                {showDate && (
                  <div className="date-separator">{formatDate(msgDate)}</div>
                )}
                <MessageBubble $sender={senderRole}>
                  <SenderName $sender={senderRole}>{senderName}</SenderName>
                  <ExpandableMessage
                    content={msg.content}
                    sender={senderRole}
                  />
                  <MessageMeta>
                    <MessageTime>{formatTime(msgDate)}</MessageTime>
                    {isMe && (
                      <span
                        style={{
                          marginLeft: "4px",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        {msg.visualization ? (
                          <CheckCheck size={14} color="#34b7f1" />
                        ) : (
                          <Check size={14} color="#999" />
                        )}
                      </span>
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
              : consultationId && !consultation?.isChatEnabled
                ? "Aguardando a psicóloga habilitar o chat..."
                : "Digite sua mensagem..."
          }
          value={message}
          disabled={
            !!(consultationId && !consultation?.isChatEnabled) ||
            !isChatAvailable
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
              // Reset height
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
            !isChatAvailable
          }
        >
          <ButtonText>Enviar</ButtonText>
          <Send size={18} className="send-icon" />
        </ResponsiveSendButton>
      </InputBar>
    </ChatContainer>
  );
}
