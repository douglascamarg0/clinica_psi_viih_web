// src/pages/Forum/Ask/ForumAsk.tsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import { BackButton } from "../../../components/backButton";

import {
  Container,
  Title,
  Subtitle,
  Form,
  FormGroup,
  Label,
  Select,
  ErrorMessage,
  SubmitButton,
} from "./styles";
import { Input } from "../../../components/input/Input";
import { Textarea } from "../../../components/textArea/TextArea";
import { showAlert } from "../../../utils/sweetAlert";
import forumService, {
  ForumTheme,
} from "../../../services/forum/forum.service"; // Import service
// import ReCAPTCHA from "react-google-recaptcha";

const genders = [
  { value: "", label: "Prefiro não dizer" },
  { value: "feminino", label: "Feminino" },
  { value: "masculino", label: "Masculino" },
  { value: "outro", label: "Outro" },
];

export default function ForumAsk() {
  const navigate = useNavigate(); // Initialize hook
  const [themes, setThemes] = useState<ForumTheme[]>([]); // State for themes
  const [loading, setLoading] = useState(false);
  // const [captchaValue, setCaptchaValue] = useState<string | null>(null);

  const [form, setForm] = useState({
    idade: "",
    sexo: "",
    temaId: "", // Changed from tema to temaId
    pergunta: "",
  });

  const [errors, setErrors] = useState({
    temaId: false,
    pergunta: false,
    // captcha: false,
  });

  useEffect(() => {
    loadThemes();
  }, []);

  const loadThemes = async () => {
    try {
      const result = await forumService.getThemes();
      if (result.status && result.data) {
        setThemes(result.data);
      }
    } catch (error) {
      console.error("Erro ao carregar temas", error);
    }
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [field]: false }));
    }
  };

  // const handleCaptchaChange = (value: string | null) => {
  //   setCaptchaValue(value);
  //   if (value) setErrors((prev) => ({ ...prev, captcha: false }));
  // };

  const validate = () => {
    const newErrors = {
      temaId: !form.temaId,
      pergunta: !form.pergunta.trim(),
      // captcha: !captchaValue,
    };
    setErrors(newErrors);
    return !newErrors.temaId && !newErrors.pergunta;
  };

  const handleSubmit = async () => {
    if (validate()) {
      setLoading(true);
      try {
        const result = await forumService.createQuestion({
          title:
            form.pergunta.substring(0, 50) +
            (form.pergunta.length > 50 ? "..." : ""), // Generate a title
          content: form.pergunta,
          themeId: Number(form.temaId),
          isAnonymous: true, // Always anonymous for now based on UI
        });

        if (result.status) {
          showAlert.success(
            "Sucesso",
            "Pergunta enviada! Ela será analisada pela nossa equipe antes de ser publicada.",
          );
          setForm({ idade: "", sexo: "", temaId: "", pergunta: "" });
          navigate("/forum"); // Go back to forum home
        } else {
          showAlert.error("Erro", result.message || "Erro ao enviar pergunta.");
        }
      } catch (error) {
        showAlert.error("Erro", "Falha ao enviar pergunta.");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <Container>
      <BackButton text="Voltar" to="/forum" />
      <Title>Fazer uma Pergunta Anônima</Title>
      <Subtitle>
        Sua identidade é 100% protegida. Preencha apenas o que desejar. Sua
        pergunta passará por aprovação antes de ser exibida.
      </Subtitle>

      <Form>
        <FormGroup>
          <Label>Idade (opcional)</Label>
          <Input
            type="number"
            min="13"
            max="120"
            placeholder="Ex: 28"
            value={form.idade}
            onChange={(e) => handleChange("idade", e.target.value)}
          />
        </FormGroup>

        <FormGroup>
          <Label>Sexo (opcional)</Label>
          <Select
            value={form.sexo}
            onChange={(e) => handleChange("sexo", e.target.value)}
          >
            {genders.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </Select>
        </FormGroup>

        <FormGroup>
          <Label>Tema *</Label>
          <Select
            value={form.temaId}
            onChange={(e) => handleChange("temaId", e.target.value)}
            $hasError={errors.temaId}
          >
            <option value="">Selecione um tema...</option>
            {themes.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </Select>
          {errors.temaId && <ErrorMessage>Selecione um tema</ErrorMessage>}
        </FormGroup>

        <FormGroup>
          <Label>Pergunta *</Label>
          <Textarea
            value={form.pergunta}
            onChange={(e) => handleChange("pergunta", e.target.value)}
            placeholder="Descreva sua dúvida ou sentimento..."
            rows={6}
            $hasError={errors.pergunta}
          />
        {errors.pergunta && <ErrorMessage>Escreva sua pergunta</ErrorMessage>}
        </FormGroup>

        {/*
        <div
          style={{
            margin: "20px 0",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <ReCAPTCHA
            sitekey="6LfxdVwsAAAAAIIVgjRNYs6romB8JmeIPdIiSzAb"
            onChange={handleCaptchaChange}
          />
          {errors.captcha && (
            <ErrorMessage style={{ marginTop: "8px" }}>
              Por favor, confirme que você não é um robô
            </ErrorMessage>
          )}
        </div>
        */}

        <SubmitButton onClick={handleSubmit} disabled={loading} fullWidth>
          {loading ? "Enviando..." : "Enviar Pergunta"}
        </SubmitButton>
      </Form>
    </Container>
  );
}
