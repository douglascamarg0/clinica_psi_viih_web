import { useState } from "react";
import styled from "styled-components";
import { Button } from "../../../components/button/Button";
import { showAlert } from "../../../utils/sweetAlert";
import medicalRecordService from "../../../services/medicalRecord/medicalRecord.service";
import ProtocolSelector from "../../../components/protocols/ProtocolSelector";
import SessionChecklist from "../../../components/protocols/SessionChecklist";
import { Protocol } from "../../../services/protocols/protocols.service";
import { TemplateSelectorModal } from "./TemplateSelectorModal";
import { TemplateEditorModal } from "./TemplateEditorModal";
import { FileText, Copy } from "lucide-react";
import { EvolutionTemplate } from "../../../services/evolution-templates/evolution-templates.service";

const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  background: white;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
`;

const SectionTitle = styled.h3`
  font-size: 1.2rem;
  color: #333;
  margin-bottom: 10px;
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 8px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-weight: 500;
  color: #374151;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const TextArea = styled.textarea`
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  min-height: 100px;
  font-family: inherit;
  font-size: 1rem;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: #7c3aed;
    box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.1);
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 20px;
`;

interface MedicalRecordFormProps {
  patientId: number;
  onSuccess: () => void;
  onCancel: () => void;
}

export function MedicalRecordForm({
  patientId,
  onSuccess,
  onCancel,
}: MedicalRecordFormProps) {
  const [loading, setLoading] = useState(false);
  const [selectedProtocol, setSelectedProtocol] = useState<Protocol | null>(
    null,
  );
  const [checklistItems, setChecklistItems] = useState<{
    [key: number]: boolean;
  }>({});
  const [form, setForm] = useState({
    subjective: "",
    objective: "",
    assessment: "",
    plan: "",
  });

  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [showTemplateEditor, setShowTemplateEditor] = useState(false);

  const handleSelectTemplate = (template: EvolutionTemplate) => {
    setForm({
      subjective: template.subjective || "",
      objective: template.objective || "",
      assessment: template.assessment || "",
      plan: template.plan || "",
    });
    setShowTemplateSelector(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.subjective && !form.objective && !form.assessment && !form.plan) {
      showAlert.error("Atenção", "Preencha pelo menos um campo do prontuário.");
      return;
    }

    setLoading(true);
    try {
      const result = await medicalRecordService.createRecord({
        patientId,
        date: new Date().toISOString(),
        ...form,
        protocolId: selectedProtocol?.id,
        checklistItems: Object.entries(checklistItems).map(
          ([id, isChecked]) => ({
            protocolItemId: Number(id),
            isChecked,
          }),
        ),
      });

      if (result.status) {
        showAlert.success("Sucesso", "Prontuário salvo com sucesso!");
        onSuccess();
      } else {
        showAlert.error("Erro", result.message);
      }
    } catch (error) {
      showAlert.error("Erro", "Falha ao salvar prontuário.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <FormContainer onSubmit={handleSubmit}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <SectionTitle>Novo Prontuário (SOAP)</SectionTitle>
          <div style={{ display: "flex", gap: "8px" }}>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowTemplateSelector(true)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 12px",
                fontSize: "0.85rem",
              }}
            >
              <FileText size={16} /> Carregar Modelo
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowTemplateEditor(true)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 12px",
                fontSize: "0.85rem",
              }}
            >
              <Copy size={16} /> Salvar como Modelo
            </Button>
          </div>
        </div>

        <div style={{ marginBottom: "10px" }}>
          <ProtocolSelector
            onSelect={setSelectedProtocol}
            selectedProtocolId={selectedProtocol?.id}
          />

          {selectedProtocol && (
            <SessionChecklist
              protocol={selectedProtocol}
              onChange={setChecklistItems}
            />
          )}
        </div>

        <FormGroup>
          <Label style={{ color: "#eab308" }}>
            S - Subjetivo (Queixa Principal / Relato)
          </Label>
          <TextArea
            name="subjective"
            value={form.subjective}
            onChange={handleChange}
            placeholder="O que o paciente relatou? Como ele se sente?"
          />
        </FormGroup>

        <FormGroup>
          <Label style={{ color: "#3b82f6" }}>
            O - Objetivo (Observação Clínica)
          </Label>
          <TextArea
            name="objective"
            value={form.objective}
            onChange={handleChange}
            placeholder="O que você observou? Aparência, comportamento..."
          />
        </FormGroup>

        <FormGroup>
          <Label style={{ color: "#ef4444" }}>
            A - Avaliação (Análise Técnica)
          </Label>
          <TextArea
            name="assessment"
            value={form.assessment}
            onChange={handleChange}
            placeholder="Sua análise clínica da sessão..."
          />
        </FormGroup>

        <FormGroup>
          <Label style={{ color: "#10b981" }}>
            P - Plano (Conduta / Encaminhamentos)
          </Label>
          <TextArea
            name="plan"
            value={form.plan}
            onChange={handleChange}
            placeholder="Próximos passos, tarefas de casa..."
          />
        </FormGroup>

        <ButtonGroup>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? "Salvando..." : "Salvar Prontuário"}
          </Button>
        </ButtonGroup>
      </FormContainer>

      {showTemplateSelector && (
        <TemplateSelectorModal
          onClose={() => setShowTemplateSelector(false)}
          onSelect={handleSelectTemplate}
          onCreateNew={() => {
            setShowTemplateSelector(false);
            setShowTemplateEditor(true);
          }}
        />
      )}

      {showTemplateEditor && (
        <TemplateEditorModal
          onClose={() => setShowTemplateEditor(false)}
          onSave={() => setShowTemplateEditor(false)}
          initialData={{
            title: "",
            ...form,
          }}
        />
      )}
    </>
  );
}
