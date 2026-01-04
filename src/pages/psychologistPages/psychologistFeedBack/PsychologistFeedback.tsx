import { Link, useParams } from "react-router-dom";
import { Container } from "./styles";
import { useState } from "react";
import { Textarea } from "../../../components/textArea/TextArea";
import { Button } from "../../../components/button/Button";
import { theme } from "../../../styles/theme";

export default function PsychologistFeedback() {
  const { id } = useParams();
  const [feedback, setFeedback] = useState("");

  return (
    <Container>
      <Link to="/psicologa" style={{ color: theme.colors.primary }}>
        Voltar
      </Link>
      <h1 style={{ margin: "24px 0" }}>Enviar Feedback - Ana Silva</h1>

      <Textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Escreva seu feedback detalhado..."
      />

      <Button
        fullWidth
        style={{ marginTop: "16px" }}
        onClick={() => alert("Feedback enviado!")}
      >
        Enviar Feedback
      </Button>
    </Container>
  );
}
