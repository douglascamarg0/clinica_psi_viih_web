// src/pages/ClientChat/ClientChat.tsx
import { useState, useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "../../../components/button/Button";
import { Input } from "../../../components/input/Input";
import {
  ChatContainer,
  Header,
  BackLink,
  Title,
  MessagesContainer,
  Messages,
  MessageBubble,
  MessageContent,
  MessageMeta,
  MessageTime,
  MessageStatus,
  InputBar,
  SenderName,
} from "./styles";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Check, CheckCheck } from "lucide-react";
import { StyledInput } from "../../../components/input/styles";
import { StyledButton } from "../../../components/button/styles";

interface Message {
  id: number;
  text: string;
  sender: "client" | "psychologist";
  timestamp: Date;
  seen: boolean;
}

const mockMessages: Message[] = [
  {
    id: 1,
    text: "Oi, Dra. Vitória! Posso adiantar a sessão de quinta?",
    sender: "client",
    timestamp: new Date(2025, 10, 14, 10, 30),
    seen: true,
  },
  {
    id: 2,
    text: "Claro! Que tal quinta às 11h?",
    sender: "psychologist",
    timestamp: new Date(2025, 10, 14, 10, 32),
    seen: true,
  },
  {
    id: 3,
    text: "Perfeito! Obrigada",
    sender: "client",
    timestamp: new Date(2025, 10, 14, 10, 33),
    seen: true,
  },
  {
    id: 4,
    text: "Excelente. Te vejo lá!",
    sender: "psychologist",
    timestamp: new Date(2025, 10, 14, 10, 35),
    seen: false,
  },
];

export default function ClientChat() {
  const { id } = useParams();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!message.trim()) return;

    const newMsg: Message = {
      id: messages.length + 1,
      text: message,
      sender: "client",
      timestamp: new Date(),
      seen: false,
    };

    setMessages((prev) => [...prev, newMsg]);
    setMessage("");

    // Simula resposta da psicóloga
    setTimeout(() => {
      const reply: Message = {
        id: messages.length + 2,
        text: "Entendido! Anotado.",
        sender: "psychologist",
        timestamp: new Date(),
        seen: false,
      };
      setMessages((prev) => [...prev, reply]);
    }, 1000);
  };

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
      <BackLink to="/cliente">Voltar</BackLink>
      <Header>
        <Title>Chat com Dra. Vitória</Title>
      </Header>

      <MessagesContainer>
        <Messages>
          {messages.map((msg, index) => {
            const showDate =
              index === 0 ||
              formatDate(msg.timestamp) !==
                formatDate(messages[index - 1].timestamp);

            const senderName =
              msg.sender === "client" ? "Você" : "Dra. Vitória";

            return (
              <div key={msg.id}>
                {showDate && (
                  <div className="date-separator">
                    {formatDate(msg.timestamp)}
                  </div>
                )}
                <MessageBubble sender={msg.sender}>
                  <SenderName sender={msg.sender}>{senderName}</SenderName>
                  <MessageContent sender={msg.sender}>
                    {msg.text}
                  </MessageContent>
                  <MessageMeta>
                    <MessageTime>{formatTime(msg.timestamp)}</MessageTime>
                    {msg.sender === "client" && (
                      <MessageStatus seen={msg.seen}>
                        {msg.seen ? (
                          <CheckCheck size={14} />
                        ) : (
                          <Check size={14} />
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

      <InputBar>
        <StyledInput
          placeholder="Digite sua mensagem..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) =>
            e.key === "Enter" &&
            !e.shiftKey &&
            (e.preventDefault(), handleSend())
          }
        />
        <StyledButton onClick={handleSend} disabled={!message.trim()}>
          Enviar
        </StyledButton>
      </InputBar>
    </ChatContainer>
  );
}
