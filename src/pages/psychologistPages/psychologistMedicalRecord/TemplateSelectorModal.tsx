import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { X, FileText, Plus } from "lucide-react";
import evolutionTemplatesService, {
  EvolutionTemplate,
} from "../../../services/evolution-templates/evolution-templates.service";
import { Button } from "../../../components/button/Button";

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
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  padding: 24px;
  border-radius: 12px;
  max-width: 500px;
  width: 90%;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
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

const TemplateList = styled.div`
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const TemplateItem = styled.div`
  padding: 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 12px;

  &:hover {
    border-color: #7c3aed;
    background: #f5f3ff;
  }
`;

const TemplateTitle = styled.span`
  font-weight: 500;
  color: #1e293b;
  flex: 1;
`;

interface TemplateSelectorModalProps {
  onSelect: (template: EvolutionTemplate) => void;
  onClose: () => void;
  onCreateNew: () => void;
}

export function TemplateSelectorModal({
  onSelect,
  onClose,
  onCreateNew,
}: TemplateSelectorModalProps) {
  const [templates, setTemplates] = useState<EvolutionTemplate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const data = await evolutionTemplatesService.findAll();
        setTemplates(data);
      } catch (error) {
        console.error("Error fetching templates", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTemplates();
  }, []);

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>Selecionar Modelo</ModalTitle>
          <CloseButton onClick={onClose}>
            <X size={20} />
          </CloseButton>
        </ModalHeader>

        {loading ? (
          <div>Carregando modelos...</div>
        ) : (
          <TemplateList>
            {templates.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "20px",
                  color: "#64748b",
                }}
              >
                Nenhum modelo salvo.
              </div>
            ) : (
              templates.map((template) => (
                <TemplateItem
                  key={template.id}
                  onClick={() => onSelect(template)}
                >
                  <FileText size={20} color="#7c3aed" />
                  <TemplateTitle>{template.title}</TemplateTitle>
                </TemplateItem>
              ))
            )}
          </TemplateList>
        )}

        <div
          style={{
            marginTop: "24px",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <Button
            variant="outline"
            onClick={onCreateNew}
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <Plus size={18} /> Novo Modelo
          </Button>
        </div>
      </ModalContent>
    </ModalOverlay>
  );
}
