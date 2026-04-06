import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import styled, { useTheme } from "styled-components";
import { ClipboardList, Calendar, Plus, FileText, X, Check, Clock, AlertCircle } from "lucide-react";
import assessmentsService, {
  Assessment,
  AssessmentResponse,
  AssessmentVinculation,
} from "../../../services/assessments/assessments.service";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { Button } from "../../../components/button/Button";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
`;

const TitleSection = styled.div`
  h3 {
    margin: 0;
    color: ${(props) => props.theme.colors.text};
  }
  p {
    margin: 4px 0 0;
    color: ${(props) => props.theme.colors.gray};
    font-size: 0.9rem;
  }
`;

const Card = styled.div<{ $isPending?: boolean }>`
  background: ${(props) => props.theme.colors.card};
  border-radius: 12px;
  padding: 20px;
  border: 1px solid ${(props) => props.$isPending ? '#f59e0b40' : props.theme.colors.border};
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  transition: all 0.2s;
  flex-wrap: wrap;

  &:hover {
    box-shadow: ${(props) => props.theme.shadow};
  }
`;

const LeftSide = styled.div`
  display: flex;
  gap: 16px;
  align-items: flex-start;
`;

const IconWrapper = styled.div<{ $isPending?: boolean }>`
  width: 48px;
  height: 48px;
  background: ${(props) => props.$isPending ? '#f59e0b20' : props.theme.colors.primary}20;
  color: ${(props) => props.$isPending ? '#f59e0b' : props.theme.colors.primary};
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const SectionTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
  margin: 24px 0 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
`;

const StatusBadge = styled.div<{ $status: "pending" | "completed" }>`
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 6px;
  background: ${(props) => props.$status === 'pending' 
    ? (props.theme.isDark ? "rgba(245, 158, 11, 0.15)" : "#fef3c7")
    : (props.theme.isDark ? "rgba(16, 185, 129, 0.15)" : "#dcfce7")
  };
  color: ${(props) => props.$status === 'pending' ? '#f59e0b' : '#10b981'};
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const AssessmentTitle = styled.h3`
  font-size: 1.1rem;
  color: ${(props) => props.theme.colors.text};
  margin: 0;
  font-weight: 600;
`;

const DateText = styled.span`
  color: ${(props) => props.theme.colors.gray};
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const ScoreBadge = styled.div<{ severity: string }>`
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.9rem;
  background: ${(props) => {
    if (props.severity.includes("Severe") || props.severity.includes("Grave"))
      return props.theme.isDark ? "rgba(239, 68, 68, 0.15)" : "#fee2e2";
    if (props.severity.includes("Moderate") || props.severity.includes("Moderada"))
      return props.theme.isDark ? "rgba(245, 158, 11, 0.15)" : "#ffedd5";
    return props.theme.isDark ? "rgba(16, 185, 129, 0.15)" : "#dcfce7";
  }};
  color: ${(props) => {
    if (props.severity.includes("Severe") || props.severity.includes("Grave"))
      return props.theme.isDark ? "#f87171" : "#ef4444";
    if (props.severity.includes("Moderate") || props.severity.includes("Moderada"))
      return props.theme.isDark ? "#fbbf24" : "#f59e0b";
    return props.theme.isDark ? "#34d399" : "#16a34a";
  }};
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 120px;
  text-align: center;

  span:first-child {
    font-size: 1.2rem;
    margin-bottom: 2px;
  }

  span:last-child {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px;
  color: ${(props) => props.theme.colors.gray};
  background: ${(props) => props.theme.colors.card};
  border-radius: 12px;
  border: 1px solid ${(props) => props.theme.colors.border};

  h3 {
    margin: 16px 0 8px;
    color: ${(props) => props.theme.colors.text};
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
  padding: 24px;
  width: 100%;
  max-width: 600px;
  max-height: 80vh;
  overflow-y: auto;
  border: 1px solid ${(props) => props.theme.colors.border};
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};

  h3 {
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
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: ${(props) => props.theme.colors.text};
  }
`;

const AssessmentList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const AssessmentOption = styled.div<{ $selected: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-radius: 12px;
  border: 2px solid ${(props) => 
    props.$selected ? props.theme.colors.primary : props.theme.colors.border};
  background: ${(props) => 
    props.$selected ? props.theme.colors.primary + "10" : "transparent"};
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

const AssessmentInfo = styled.div`
  flex: 1;

  h4 {
    margin: 0;
    color: ${(props) => props.theme.colors.text};
    font-size: 1rem;
  }

  p {
    margin: 4px 0 0;
    color: ${(props) => props.theme.colors.gray};
    font-size: 0.85rem;
  }
`;

const SelectIcon = styled.div<{ $selected: boolean }>`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid ${(props) => 
    props.$selected ? props.theme.colors.primary : props.theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${(props) => props.$selected ? props.theme.colors.primary : "transparent"};
  color: white;
`;

const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid ${(props) => props.theme.colors.border};
`;

interface Props {
  patientId: number;
}

export function AssessmentHistory({ patientId }: Props) {
  const theme = useTheme();
  const navigate = useNavigate();
  const [history, setHistory] = useState<AssessmentResponse[]>([]);
  const [vinculations, setVinculations] = useState<AssessmentVinculation[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [selectedResponse, setSelectedResponse] = useState<AssessmentResponse | null>(null);
  const [availableAssessments, setAvailableAssessments] = useState<Assessment[]>([]);
  const [selectedAssessment, setSelectedAssessment] = useState<Assessment | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loadHistory = useCallback(async () => {
    try {
      setLoading(true);
      console.log("Loading for patientId:", patientId);
      const [historyData, vinculationsData] = await Promise.all([
        assessmentsService.getPatientHistory(patientId),
        assessmentsService.getPatientVinculations(patientId),
      ]);
      console.log("History:", historyData);
      console.log("Vinculations:", vinculationsData);
      setHistory(historyData);
      setVinculations(vinculationsData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [patientId]);

  const loadAvailableAssessments = async () => {
    try {
      const data = await assessmentsService.getAll();
      setAvailableAssessments(data);
    } catch (error) {
      console.error("Error loading assessments", error);
    }
  };

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleOpenModal = async () => {
    setShowModal(true);
    setSelectedAssessment(null);
    await loadAvailableAssessments();
  };

  const handleVinculate = async () => {
    if (!selectedAssessment) return;
    
    try {
      setSubmitting(true);
      await assessmentsService.vinculate(patientId, selectedAssessment.id);
      setShowModal(false);
      loadHistory();
    } catch (error) {
      console.error("Error vinculating assessment", error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleViewResponse = (response: AssessmentResponse) => {
    setSelectedResponse(response);
    setShowResponseModal(true);
  };

  if (loading) return <LoadingSpinner />;

  const pendingVinculations = vinculations.filter(v => v.status === 'pending');
  const completedVinculations = vinculations.filter(v => v.status === 'completed');

  return (
    <Container>
      <Header>
        <TitleSection>
          <h3>Avaliações</h3>
          <p>Avaliações vinculadas ao paciente</p>
        </TitleSection>
        <Button onClick={handleOpenModal}>
          <Plus size={18} style={{ marginRight: 8 }} />
          Vincular Avaliação
        </Button>
      </Header>

      {vinculations.length === 0 ? (
        <EmptyState>
          <ClipboardList size={48} style={{ opacity: 0.3, marginBottom: 16 }} />
          <h3>Nenhuma avaliação vinculada</h3>
          <p>Vincule uma avaliação para este paciente responder.</p>
          <Button 
            variant="secondary" 
            onClick={handleOpenModal}
            style={{ marginTop: 16 }}
          >
            <Plus size={18} style={{ marginRight: 8 }} />
            Vincular Avaliação
          </Button>
        </EmptyState>
      ) : (
        <>
          {pendingVinculations.length > 0 && (
            <>
              <SectionTitle>
                <Clock size={18} />
                Pendentes ({pendingVinculations.length})
              </SectionTitle>
              {pendingVinculations.map((vinculation) => (
                <Card key={vinculation.id} $isPending>
                  <LeftSide>
                    <IconWrapper $isPending>
                      <Clock size={24} />
                    </IconWrapper>
                    <Info>
                      <AssessmentTitle>
                        {vinculation.assessment?.title || `Avaliação #${vinculation.assessmentId}`}
                      </AssessmentTitle>
                      <DateText>
                        <Calendar size={14} />
                        Vinculada em {new Date(vinculation.createdAt).toLocaleDateString()}
                        {vinculation.dueDate && ` • Prazo: ${new Date(vinculation.dueDate).toLocaleDateString()}`}
                      </DateText>
                    </Info>
                  </LeftSide>
                  <StatusBadge $status="pending">
                    <Clock size={14} />
                    Pendente
                  </StatusBadge>
                </Card>
              ))}
            </>
          )}

          {completedVinculations.length > 0 && (
            <>
              <SectionTitle>
                <Check size={18} />
                Respondidas ({completedVinculations.length})
              </SectionTitle>
              {completedVinculations.map((vinculation) => {
                const response = history.find(h => h.assessmentId === vinculation.assessmentId);
                return (
                  <Card key={vinculation.id}>
                    <LeftSide>
                      <IconWrapper>
                        <ClipboardList size={24} />
                      </IconWrapper>
                      <Info>
                        <AssessmentTitle>
                          {vinculation.assessment?.title || `Avaliação #${vinculation.assessmentId}`}
                        </AssessmentTitle>
                        {response ? (
                          <DateText>
                            <Calendar size={14} />
                            Respondida em {new Date(response.completedAt).toLocaleDateString()} às{" "}
                            {new Date(response.completedAt).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </DateText>
                        ) : (
                          <DateText>
                            <Calendar size={14} />
                            Concluída
                          </DateText>
                        )}
                      </Info>
                    </LeftSide>
                    {response ? (
                      <>
                        <ScoreBadge severity={response.severity || "N/A"}>
                          <span>{response.totalScore} pts</span>
                          <span>{response.severity || "N/A"}</span>
                        </ScoreBadge>
                        <Button 
                          variant="secondary" 
                          style={{ marginLeft: 8 }}
                          onClick={() => handleViewResponse(response)}
                        >
                          Ver Resposta
                        </Button>
                      </>
                    ) : (
                      <StatusBadge $status="completed">
                        <Check size={14} />
                        Concluída
                      </StatusBadge>
                    )}
                  </Card>
                );
              })}
            </>
          )}
        </>
      )}

      {showModal && (
        <ModalOverlay onClick={() => setShowModal(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h3>Vincular Avaliação</h3>
              <CloseButton onClick={() => setShowModal(false)}>
                <X size={24} />
              </CloseButton>
            </ModalHeader>

            <Button 
              variant="secondary" 
              onClick={() => navigate("/psicologa/avaliacoes/nova")}
              style={{ marginBottom: 16, width: "100%" }}
            >
              <Plus size={18} style={{ marginRight: 8 }} />
              Cadastrar nova avaliação
            </Button>

            {availableAssessments.length === 0 ? (
              <EmptyState style={{ padding: 20 }}>
                <p>Nenhuma avaliação disponível.</p>
                <p>Cadastre uma nova avaliação para continuar.</p>
              </EmptyState>
            ) : (
              <AssessmentList>
                {availableAssessments.map((assessment) => (
                  <AssessmentOption
                    key={assessment.id}
                    $selected={selectedAssessment?.id === assessment.id}
                    onClick={() => setSelectedAssessment(assessment)}
                  >
                    <SelectIcon $selected={selectedAssessment?.id === assessment.id}>
                      {selectedAssessment?.id === assessment.id && <Check size={14} />}
                    </SelectIcon>
                    <AssessmentInfo>
                      <h4>{assessment.title}</h4>
                      <p>{assessment.description || "Sem descrição"}</p>
                    </AssessmentInfo>
                  </AssessmentOption>
                ))}
              </AssessmentList>
            )}

            <ModalFooter>
              <Button variant="outline" onClick={() => setShowModal(false)}>
                Cancelar
              </Button>
              <Button 
                onClick={handleVinculate} 
                disabled={!selectedAssessment || submitting}
              >
                {submitting ? "Vinculando..." : "Vincular"}
              </Button>
            </ModalFooter>
          </ModalContent>
        </ModalOverlay>
      )}

      {showResponseModal && selectedResponse && (
        <ModalOverlay onClick={() => setShowResponseModal(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()} style={{ maxWidth: 600 }}>
            <ModalHeader>
              <h3>{selectedResponse.assessment?.title || 'Avaliação'}</h3>
              <CloseButton onClick={() => setShowResponseModal(false)}>
                <X size={24} />
              </CloseButton>
            </ModalHeader>
            
            <div style={{ padding: '0 20px 20px' }}>
              <div style={{ marginBottom: 16, display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                <div>
                  <strong>Data:</strong> {new Date(selectedResponse.completedAt).toLocaleDateString('pt-BR')}
                </div>
                <div>
                  <strong>Pontuação:</strong> {selectedResponse.totalScore}
                </div>
                <div>
                  <strong>Severidade:</strong> {selectedResponse.severity}
                </div>
              </div>

              <h4 style={{ marginBottom: 12 }}>Respostas:</h4>
              {selectedResponse.answers && Object.entries(selectedResponse.answers).map(([key, value]) => {
                const questionNum = key.replace('q', '');
                return (
                  <div key={key} style={{ marginBottom: 12, padding: 12, background: theme.colors.input, borderRadius: 8 }}>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>Pergunta {questionNum}</div>
                    <div style={{ color: theme.colors.gray }}>
                      {typeof value === 'string' ? value : Array.isArray(value) ? value.join(', ') : String(value)}
                    </div>
                  </div>
                );
              })}
            </div>
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
}
