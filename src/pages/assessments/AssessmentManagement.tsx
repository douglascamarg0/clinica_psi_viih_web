import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled, { useTheme } from "styled-components";
import { Plus, X, Save, Trash2, Type, List, CheckSquare, FileText } from "lucide-react";
import { Button } from "../../components/button/Button";
import { LoadingSpinner } from "../../components/loading/LoadingSpinner";
import { BackButton } from "../../components/backButton";
import assessmentsService, { Assessment } from "../../services/assessments/assessments.service";
import { showAlert } from "../../utils/sweetAlert";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
`;

const Title = styled.h1`
  color: ${(props) => props.theme.colors.text};
  font-size: 1.8rem;
  margin: 0;
`;

const Card = styled.div`
  background: ${(props) => props.theme.colors.card};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 16px;
`;

const AssessmentCard = styled(Card)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
    box-shadow: ${(props) => props.theme.shadow};
  }
`;

const AssessmentInfo = styled.div`
  h3 {
    margin: 0 0 4px;
    color: ${(props) => props.theme.colors.text};
  }
  p {
    margin: 0;
    color: ${(props) => props.theme.colors.gray};
    font-size: 0.9rem;
  }
`;

const QuestionCard = styled.div`
  background: ${(props) => props.theme.colors.input};
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  border: 1px solid ${(props) => props.theme.colors.border};
`;

const QuestionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
`;

const QuestionNumber = styled.span`
  background: ${(props) => props.theme.colors.primary};
  color: white;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 600;
`;

const QuestionTitle = styled.input`
  flex: 1;
  background: transparent;
  border: none;
  color: ${(props) => props.theme.colors.text};
  font-size: 1rem;
  font-weight: 500;
  outline: none;

  &::placeholder {
    color: ${(props) => props.theme.colors.gray};
  }
`;

const OptionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-left: 36px;
`;

const OptionItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const OptionRadio = styled.div<{ $type: string }>`
  width: 18px;
  height: 18px;
  border-radius: ${(props) => props.$type === "single" ? "50%" : "4px"};
  border: 2px solid ${(props) => props.theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const OptionInput = styled.input`
  flex: 1;
  background: ${(props) => props.theme.colors.card};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 6px;
  padding: 8px 12px;
  color: ${(props) => props.theme.colors.text};
  outline: none;

  &:focus {
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

const RemoveOptionButton = styled.button`
  background: none;
  border: none;
  color: ${(props) => props.theme.colors.gray};
  cursor: pointer;
  padding: 4px;

  &:hover {
    color: #ef4444;
  }
`;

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
  padding: 20px;
`;

const ModalContent = styled.div`
  background: ${(props) => props.theme.colors.card};
  border-radius: 16px;
  width: 100%;
  max-width: 800px;
  max-height: 90vh;
  overflow-y: auto;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};

  h2 {
    margin: 0;
    color: ${(props) => props.theme.colors.text};
  }
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${(props) => props.theme.colors.gray};
  padding: 4px;

  &:hover {
    color: ${(props) => props.theme.colors.text};
  }
`;

const ModalBody = styled.div`
  padding: 24px;
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => props.theme.colors.input};
  color: ${(props) => props.theme.colors.text};
  font-size: 1rem;
  outline: none;

  &:focus {
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => props.theme.colors.input};
  color: ${(props) => props.theme.colors.text};
  font-size: 1rem;
  min-height: 100px;
  resize: vertical;
  outline: none;

  &:focus {
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

const FieldTypeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
`;

const FieldTypeCard = styled.div<{ $selected: boolean }>`
  padding: 20px;
  border-radius: 12px;
  border: 2px solid ${(props) =>
    props.$selected ? props.theme.colors.primary : props.theme.colors.border};
  background: ${(props) =>
    props.$selected ? props.theme.colors.primary + "10" : "transparent"};
  cursor: pointer;
  text-align: center;
  transition: all 0.2s;

  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

const FieldTypeIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${(props) => props.theme.colors.primary}20;
  color: ${(props) => props.theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 12px;
`;

const FieldTypeName = styled.span`
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
`;

const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 20px 24px;
  border-top: 1px solid ${(props) => props.theme.colors.border};
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: ${(props) => props.theme.colors.gray};

  h3 {
    margin: 16px 0 8px;
    color: ${(props) => props.theme.colors.text};
  }
`;

type FieldType = "text" | "multiple" | "single";

interface QuestionField {
  id: string;
  type: FieldType;
  title: string;
  options?: string[];
}

interface AssessmentFormData {
  title: string;
  code: string;
  description: string;
  questions: QuestionField[];
}

const fieldTypes = [
  { type: "text" as FieldType, name: "Texto", icon: Type, desc: "Resposta livre" },
  { type: "single" as FieldType, name: "Única Alternativa", icon: List, desc: "Escolha uma opção" },
  { type: "multiple" as FieldType, name: "Múltipla Alternativa", icon: CheckSquare, desc: "Selecione várias" },
];

export default function AssessmentManagement() {
  const theme = useTheme();
  const navigate = useNavigate();
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showFieldModal, setShowFieldModal] = useState(false);
  const [selectedFieldType, setSelectedFieldType] = useState<FieldType | null>(null);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<AssessmentFormData>({
    title: "",
    code: "",
    description: "",
    questions: [],
  });
  const [newFieldTitle, setNewFieldTitle] = useState("");
  const [newFieldOptions, setNewFieldOptions] = useState<string[]>([""]);

  useEffect(() => {
    loadAssessments();
  }, []);

  const loadAssessments = async () => {
    try {
      setLoading(true);
      const data = await assessmentsService.getAll();
      setAssessments(data);
    } catch (error) {
      console.error("Error loading assessments", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = () => {
    setFormData({ title: "", code: "", description: "", questions: [] });
    setShowModal(true);
  };

  const handleAddField = () => {
    setSelectedFieldType(null);
    setNewFieldTitle("");
    setNewFieldOptions([""]);
    setShowFieldModal(true);
  };

  const handleSelectFieldType = (type: FieldType) => {
    setSelectedFieldType(type);
  };

  const handleAddOption = () => {
    setNewFieldOptions([...newFieldOptions, ""]);
  };

  const handleRemoveOption = (index: number) => {
    if (newFieldOptions.length > 1) {
      setNewFieldOptions(newFieldOptions.filter((_, i) => i !== index));
    }
  };

  const handleOptionChange = (index: number, value: string) => {
    const updated = [...newFieldOptions];
    updated[index] = value;
    setNewFieldOptions(updated);
  };

  const handleCreateField = () => {
    if (!selectedFieldType || !newFieldTitle) return;

    const newField: QuestionField = {
      id: Date.now().toString(),
      type: selectedFieldType,
      title: newFieldTitle,
      options: selectedFieldType !== "text" ? newFieldOptions.filter(o => o.trim()) : undefined,
    };

    setFormData({
      ...formData,
      questions: [...formData.questions, newField],
    });

    setShowFieldModal(false);
    setSelectedFieldType(null);
    setNewFieldTitle("");
    setNewFieldOptions([""]);
  };

  const handleRemoveQuestion = (id: string) => {
    setFormData({
      ...formData,
      questions: formData.questions.filter(q => q.id !== id),
    });
  };

  const handleSave = async () => {
    if (!formData.title || !formData.code || formData.questions.length === 0) {
      showAlert.warning("Atenção", "Preencha o título, código e adicione pelo menos uma questão.");
      return;
    }

    try {
      setSaving(true);
      const questions = formData.questions.map((q, index) => ({
        id: index + 1,
        text: q.title,
        options: q.options || [],
        type: q.type,
      }));

      await assessmentsService.create({
        title: formData.title,
        code: formData.code,
        description: formData.description,
        questions,
      });

      showAlert.success("Sucesso", "Avaliação criada com sucesso!");
      setShowModal(false);
      loadAssessments();
    } catch (error: any) {
      console.error("Error creating assessment", error);
      showAlert.error("Erro", error?.response?.data?.message || "Falha ao criar avaliação.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <Container>
      <BackButton />

      <Header>
        <Title>Gerenciar Avaliações</Title>
        <Button onClick={handleOpenModal}>
          <Plus size={18} style={{ marginRight: 8 }} />
          Nova Avaliação
        </Button>
      </Header>

      {assessments.length === 0 ? (
        <EmptyState>
          <FileText size={48} style={{ opacity: 0.3 }} />
          <h3>Nenhuma avaliação encontrada</h3>
          <p>Crie sua primeira avaliação para começar.</p>
          <Button onClick={handleOpenModal} style={{ marginTop: 16 }}>
            <Plus size={18} style={{ marginRight: 8 }} />
            Nova Avaliação
          </Button>
        </EmptyState>
      ) : (
        assessments.map((assessment) => (
          <AssessmentCard key={assessment.id}>
            <AssessmentInfo>
              <h3>{assessment.title}</h3>
              <p>{assessment.code} • {assessment.questions?.length || 0} questões</p>
            </AssessmentInfo>
          </AssessmentCard>
        ))
      )}

      {showModal && (
        <ModalOverlay onClick={() => setShowModal(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h2>Nova Avaliação</h2>
              <CloseButton onClick={() => setShowModal(false)}>
                <X size={24} />
              </CloseButton>
            </ModalHeader>
            <ModalBody>
              <FormGroup>
                <Label>Título da Avaliação</Label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Ex: Questionário de Ansiedade"
                />
              </FormGroup>

              <FormGroup>
                <Label>Código</Label>
                <Input
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  placeholder="Ex: GAD-7"
                />
              </FormGroup>

              <FormGroup>
                <Label>Descrição (opcional)</Label>
                <TextArea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Descreva o propósito desta avaliação..."
                />
              </FormGroup>

              <FormGroup>
                <Label>Perguntas</Label>
                {formData.questions.map((q, index) => (
                  <QuestionCard key={q.id}>
                    <QuestionHeader>
                      <QuestionNumber>{index + 1}</QuestionNumber>
                      <QuestionTitle value={q.title} readOnly />
                      <RemoveOptionButton onClick={() => handleRemoveQuestion(q.id)}>
                        <Trash2 size={16} />
                      </RemoveOptionButton>
                    </QuestionHeader>
                    {q.options && q.options.length > 0 && (
                      <OptionList>
                        {q.options.map((opt, optIndex) => (
                          <OptionItem key={optIndex}>
                            <OptionRadio $type={q.type} />
                            <OptionInput value={opt} readOnly />
                          </OptionItem>
                        ))}
                      </OptionList>
                    )}
                  </QuestionCard>
                ))}

                <Button variant="outline" onClick={handleAddField} style={{ width: "100%" }}>
                  <Plus size={18} style={{ marginRight: 8 }} />
                  Adicionar Campo
                </Button>
              </FormGroup>
            </ModalBody>
            <ModalFooter>
              <Button variant="outline" onClick={() => setShowModal(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSave} disabled={saving || !formData.title || !formData.code || formData.questions.length === 0}>
                <Save size={18} style={{ marginRight: 8 }} />
                {saving ? "Salvando..." : "Salvar"}
              </Button>
            </ModalFooter>
          </ModalContent>
        </ModalOverlay>
      )}

      {showFieldModal && (
        <ModalOverlay onClick={() => setShowFieldModal(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h2>Adicionar Campo</h2>
              <CloseButton onClick={() => setShowFieldModal(false)}>
                <X size={24} />
              </CloseButton>
            </ModalHeader>
            <ModalBody>
              {!selectedFieldType ? (
                <>
                  <Label>Tipo de Campo</Label>
                  <FieldTypeGrid>
                    {fieldTypes.map((ft) => (
                      <FieldTypeCard
                        key={ft.type}
                        $selected={false}
                        onClick={() => handleSelectFieldType(ft.type)}
                      >
                        <FieldTypeIcon>
                          <ft.icon size={24} />
                        </FieldTypeIcon>
                        <FieldTypeName>{ft.name}</FieldTypeName>
                      </FieldTypeCard>
                    ))}
                  </FieldTypeGrid>
                </>
              ) : (
                <>
                  <FormGroup>
                    <Label>Pergunta/Título</Label>
                    <Input
                      value={newFieldTitle}
                      onChange={(e) => setNewFieldTitle(e.target.value)}
                      placeholder="Digite a pergunta..."
                    />
                  </FormGroup>

                  {selectedFieldType !== "text" && (
                    <FormGroup>
                      <Label>Alternativas</Label>
                      {newFieldOptions.map((opt, index) => (
                        <OptionItem key={index} style={{ marginBottom: 8 }}>
                          <OptionRadio $type={selectedFieldType} />
                          <OptionInput
                            value={opt}
                            onChange={(e) => handleOptionChange(index, e.target.value)}
                            placeholder={`Alternativa ${index + 1}`}
                          />
                          {newFieldOptions.length > 1 && (
                            <RemoveOptionButton onClick={() => handleRemoveOption(index)}>
                              <X size={16} />
                            </RemoveOptionButton>
                          )}
                        </OptionItem>
                      ))}
                      <Button variant="outline" onClick={handleAddOption} style={{ marginTop: 8 }}>
                        <Plus size={16} style={{ marginRight: 8 }} />
                        Adicionar Alternativa
                      </Button>
                    </FormGroup>
                  )}
                </>
              )}
            </ModalBody>
            <ModalFooter>
              <Button variant="outline" onClick={() => setShowFieldModal(false)}>
                Cancelar
              </Button>
              {selectedFieldType && (
                <Button onClick={handleCreateField} disabled={!newFieldTitle}>
                  Criar Campo
                </Button>
              )}
            </ModalFooter>
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
}
