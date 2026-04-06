import React, { useState } from "react";
import styled from "styled-components";
import { X, Save } from "lucide-react";
import evolutionTemplatesService from "../../../services/evolution-templates/evolution-templates.service";
import { Button } from "../../../components/button/Button";
import { showAlert } from "../../../utils/sweetAlert";

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1100;
`;

const ModalContent = styled.div`
  background: white;
  padding: 24px;
  border-radius: 12px;
  max-width: 600px;
  width: 95%;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  overflow-y: auto;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const ModalTitle = styled.h2`
  font-size: 1.25rem;
  color: #1e293b;
  margin: 0;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: #64748b;
  cursor: pointer;
  &:hover {
    color: #1e293b;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
`;

const Label = styled.label`
  font-weight: 500;
  color: #374151;
  font-size: 0.9rem;
`;

const Input = styled.input`
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 1rem;
`;

const TextArea = styled.textarea`
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  min-height: 80px;
  font-size: 0.95rem;
  resize: vertical;
`;

interface TemplateEditorModalProps {
  onClose: () => void;
  onSave: () => void;
  initialData?: {
    title: string;
    subjective: string;
    objective: string;
    assessment: string;
    plan: string;
  };
}

export function TemplateEditorModal({
  onClose,
  onSave,
  initialData,
}: TemplateEditorModalProps) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(
    initialData || {
      title: "",
      subjective: "",
      objective: "",
      assessment: "",
      plan: "",
    },
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title) {
      showAlert.error("Erro", "O título é obrigatório");
      return;
    }

    setLoading(true);
    try {
      await evolutionTemplatesService.create(form);
      showAlert.success("Sucesso", "Modelo salvo com sucesso!");
      onSave();
    } catch (error) {
      showAlert.error("Erro", "Falha ao salvar o modelo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>Novo Modelo de Evolução</ModalTitle>
          <CloseButton onClick={onClose}>
            <X size={20} />
          </CloseButton>
        </ModalHeader>

        <form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Título do Modelo</Label>
            <Input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Ex: TCC - Primeira Sessão"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>S - Subjetivo (Sugestão de texto)</Label>
            <TextArea
              name="subjective"
              value={form.subjective}
              onChange={handleChange}
            />
          </FormGroup>

          <FormGroup>
            <Label>O - Objetivo (Sugestão de texto)</Label>
            <TextArea
              name="objective"
              value={form.objective}
              onChange={handleChange}
            />
          </FormGroup>

          <FormGroup>
            <Label>A - Avaliação (Sugestão de texto)</Label>
            <TextArea
              name="assessment"
              value={form.assessment}
              onChange={handleChange}
            />
          </FormGroup>

          <FormGroup>
            <Label>P - Plano (Sugestão de texto)</Label>
            <TextArea name="plan" value={form.plan} onChange={handleChange} />
          </FormGroup>

          <div
            style={{
              marginTop: "24px",
              display: "flex",
              justifyContent: "flex-end",
              gap: "12px",
            }}
          >
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={loading}
              style={{ display: "flex", alignItems: "center", gap: "8px" }}
            >
              <Save size={18} /> {loading ? "Salvando..." : "Salvar Modelo"}
            </Button>
          </div>
        </form>
      </ModalContent>
    </ModalOverlay>
  );
}
