import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import { theme } from "../../../styles/theme";
import { Input } from "../../../components/input/Input";
import { Button } from "../../../components/button/Button";
import { ChatContainer, Message, Messages } from "./styles";


export default function PsychologistChat() {
  const { id } = useParams();
  const [message, setMessage] = useState("");
  const [messages] = useState([
    { id: 1, text: "Oi, Dra. Vitória! Posso adiantar?", isPsychologist: false },
    { id: 2, text: "Claro! Que tal quinta às 11h?", isPsychologist: true },
  ]);

  return (
    <ChatContainer>
      <Link to="/psicologa" style={{ color: theme.colors.primary }}>
        Voltar
      </Link>
      <h2 style={{ margin: "16px 0" }}>Chat com Ana Silva</h2>

      <Messages>
        {messages.map((msg) => (
          <Message key={msg.id} isPsychologist={msg.isPsychologist}>
            {msg.text}
          </Message>
        ))}
      </Messages>

      <div style={{ display: "flex", gap: "8px" }}>
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Digite sua mensagem..."
          onKeyPress={(e) => e.key === "Enter" && setMessage("")}
        />
        <Button onClick={() => setMessage("")}>Enviar</Button>
      </div>
    </ChatContainer>
  );
}
