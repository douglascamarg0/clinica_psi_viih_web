// src/pages/VideoCall/VideoCall.tsx
import { useState, useRef, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Phone, MessageSquare, Eye, EyeOff, ExternalLink } from "lucide-react";

import {
  Container,
  BackLink,
  VideoSection,
  Controls,
  ControlButton,
  ChatSection,
  MessagesContainer,
  Messages,
  MessageBubble,
  MessageContent,
  MessageMeta,
  MessageTime,
  MessageStatus,
  InputBar,
  ToggleButton,
} from "./styles";
import { StyledInput } from "../../components/input/styles";
import { StyledButton } from "../../components/button/styles";
import api from "../../services/api";

interface Message {
  id: number;
  text: string;
  sender: "client" | "psychologist";
  timestamp: Date;
  seen: boolean;
}

// Tipo para o provedor de videochamada
type VideoProvider = "jitsi" | "google-meet";

declare global {
  interface Window {
    JitsiMeetExternalAPI: any;
  }
}

export default function VideoCall() {
  const { id } = useParams<{ id: string }>();
  // Altere para "google-meet" para usar Google Meet
  const [videoProvider] = useState<VideoProvider>("google-meet");
  const [showVideo, setShowVideo] = useState(true);
  const [message, setMessage] = useState("");
  const [meetLink, setMeetLink] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Oi, Dra. Vitória! Tudo bem?",
      sender: "client",
      timestamp: new Date(2025, 10, 14, 10, 30),
      seen: true,
    },
    {
      id: 2,
      text: "Oi! Tudo ótimo. Vamos começar?",
      sender: "psychologist",
      timestamp: new Date(2025, 10, 14, 10, 31),
      seen: true,
    },
  ]);

  const jitsiRef = useRef<HTMLDivElement>(null);
  const meetIframeRef = useRef<HTMLIFrameElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll automático do chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Cria link do Google Meet
  useEffect(() => {
    if (videoProvider === "google-meet" && id && !meetLink) {
      // Tenta buscar o link do backend primeiro
      const fetchMeetLink = async () => {
        try {
          const response = await api.get(`/consultations/${id}/meet-link`);

          if (response.data.status && response.data.data?.meetLink) {
            setMeetLink(response.data.data.meetLink);
            return;
          }
        } catch (error) {
          console.warn(
            "Backend não disponível ou endpoint não implementado. Usando link temporário.",
            error
          );
        }

        // Fallback: Gera um link temporário (pode não funcionar sem API do Google)
        // Em produção, você DEVE criar a reunião via Google Calendar API no backend
        const roomCode = `ConsultaPsicologica_${id}_${Date.now()}`;
        const link = `https://meet.google.com/${roomCode}`;
        setMeetLink(link);
      };

      fetchMeetLink();
    }
  }, [videoProvider, id, meetLink]);

  // Inicializa o Jitsi Meet
  useEffect(() => {
    if (videoProvider !== "jitsi" || !jitsiRef.current || !showVideo || !id) return;

    const domain = "meet.jit.si";
    const roomName = `ConsultaPsicologica_${id}`;

    const options = {
      roomName,
      parentNode: jitsiRef.current,
      width: "100%",
      height: "100%",
      configOverwrite: {
        startWithAudioMuted: false,
        startWithVideoMuted: false,
        disableDeepLinking: true,
      },
      interfaceConfigOverwrite: {
        SHOW_JITSI_WATERMARK: false,
        SHOW_BRAND_WATERMARK: false,
        SHOW_CHROME_EXTENSION_BANNER: false,
        TOOLBAR_BUTTONS: ["microphone", "camera", "fullscreen", "hangup"],
      },
      userInfo: {
        displayName: "Paciente", // Você pode pegar do contexto/auth
      },
    };

    const api = new window.JitsiMeetExternalAPI(domain, options);

    return () => {
      api.dispose();
    };
  }, [id, showVideo, videoProvider]);

  // Abre Google Meet em nova janela
  const openGoogleMeet = () => {
    if (meetLink) {
      window.open(meetLink, "_blank", "width=1280,height=720");
    }
  };

  // Enviar mensagem + salvar no backend
  const handleSend = async () => {
    if (!message.trim()) return;

    const newMessage: Message = {
      id: Date.now(),
      text: message.trim(),
      sender: "client",
      timestamp: new Date(),
      seen: false,
    };

    // 1. Atualiza localmente (otimismo)
    setMessages((prev) => [...prev, newMessage]);
    setMessage("");

    // 2. Envia pro backend (ajuste a URL conforme seu backend)
    try {
      await fetch(`/api/consultations/${id}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // "Authorization": `Bearer ${token}` // se precisar
        },
        body: JSON.stringify({
          text: newMessage.text,
          sender: "client",
          timestamp: newMessage.timestamp.toISOString(),
        }),
      });
      // Se quiser atualizar o "visto", pode fazer um polling ou WebSocket
    } catch (err) {
      console.error("Erro ao salvar mensagem", err);
      // Opcional: mostrar toast de erro
    }
  };

  const formatTime = (date: Date) => format(date, "HH:mm", { locale: ptBR });

  return (
    <Container>
      <BackLink to="/cliente/consultas">← Voltar para consultas</BackLink>

      {/* =============== SEÇÃO DO VÍDEO =============== */}
      <VideoSection>
        {showVideo ? (
          videoProvider === "google-meet" ? (
            <div
              style={{
                height: "calc(100vh - 200px)",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                position: "relative",
                background: "#111",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "20px",
              }}
            >
              {meetLink ? (
                <>
                  <div style={{ textAlign: "center", color: "white" }}>
                    <h3 style={{ marginBottom: "12px", fontSize: "1.2rem" }}>
                      Google Meet
                    </h3>
                    <p style={{ color: "#999", marginBottom: "20px" }}>
                      Clique no botão abaixo para abrir a videochamada
                    </p>
                    <StyledButton
                      onClick={openGoogleMeet}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <ExternalLink size={20} />
                      Abrir Google Meet
                    </StyledButton>
                  </div>
                  {/* Tentativa de iframe (pode não funcionar devido a políticas do Google) */}
                  <iframe
                    ref={meetIframeRef}
                    src={meetLink}
                    style={{
                      width: "100%",
                      height: "100%",
                      border: "none",
                      display: "none", // Oculto por padrão devido a limitações
                    }}
                    allow="camera; microphone; fullscreen; display-capture"
                    title="Google Meet"
                  />
                </>
              ) : (
                <div style={{ color: "#666", textAlign: "center" }}>
                  <p>Carregando reunião...</p>
                </div>
              )}
            </div>
          ) : (
            <div
              ref={jitsiRef}
              style={{
                height: "calc(100vh - 200px)",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                position: "relative",
              }}
            />
          )
        ) : (
          <div
            style={{
              height: "calc(100vh - 200px)",
              background: "#111",
              borderRadius: "12px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              color: "#666",
              fontSize: "1.4rem",
            }}
          >
            <MessageSquare size={64} />
            <p style={{ marginTop: 16 }}>Vídeo ocultado</p>
          </div>
        )}

        {/* Botão ocultar/mostrar vídeo */}
        <ToggleButton
          onClick={() => setShowVideo(!showVideo)}
          $position="top-right"
        >
          {showVideo ? <EyeOff size={20} /> : <Eye size={20} />}
        </ToggleButton>

        {/* Controles inferiores */}
        <Controls>
          <ControlButton
            $danger
            onClick={() => {
              if (confirm("Tem certeza que deseja encerrar a consulta?")) {
                window.location.href = "/cliente/consultas";
              }
            }}
          >
            <Phone size={24} /> Encerrar
          </ControlButton>
        </Controls>
      </VideoSection>

      {/* =============== CHAT LATERAL =============== */}
      <ChatSection>
        <MessagesContainer>
          <Messages>
            {messages.map((msg, i) => {
              const showDate =
                i === 0 ||
                format(messages[i - 1].timestamp, "dd/MM") !==
                  format(msg.timestamp, "dd/MM");

              return (
                <div key={msg.id}>
                  {showDate && (
                    <div className="date-separator">
                      {format(msg.timestamp, "dd 'de' MMMM", { locale: ptBR })}
                    </div>
                  )}
                  <MessageBubble sender={msg.sender}>
                    <div
                      className="sender-name"
                      style={{
                        fontSize: "0.8rem",
                        color: "#666",
                        marginBottom: "4px",
                      }}
                    >
                      {msg.sender === "client" ? "Você" : "Dra. Vitória"}
                    </div>
                    <MessageContent sender={msg.sender}>
                      {msg.text}
                    </MessageContent>
                    <MessageMeta>
                      <MessageTime>{formatTime(msg.timestamp)}</MessageTime>
                      {msg.sender === "client" && (
                        <MessageStatus seen={msg.seen}>
                          {msg.seen ? "Visto" : "Enviado"}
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
            placeholder="Digite uma mensagem..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <StyledButton onClick={handleSend} disabled={!message.trim()}>
            Enviar
          </StyledButton>
        </InputBar>
      </ChatSection>
    </Container>
  );
}
