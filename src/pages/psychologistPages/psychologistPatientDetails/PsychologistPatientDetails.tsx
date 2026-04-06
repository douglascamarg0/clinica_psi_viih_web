import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styled, { useTheme } from "styled-components";
import { FileText, Book, User, ClipboardList, MessageSquare } from "lucide-react";
import { MedicalRecordList } from "../psychologistMedicalRecord/MedicalRecordList";
import { MedicalRecordForm } from "../psychologistMedicalRecord/MedicalRecordForm";
import { AssessmentHistory } from "../psychologistAssessmentHistory/AssessmentHistory";
import { ClinicalMap } from "./tabs/ClinicalMap";
import { FeedbacksTab } from "./tabs/FeedbacksTab";
import { DadosPessoaisTab } from "./tabs/DadosPessoaisTab";
import { DiarioHumorTab } from "./tabs/DiarioHumorTab";
import { Activity } from "lucide-react";
import { BackButton } from "../../../components/backButton";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
  background-color: ${(props) => props.theme.colors.background};
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 24px;
`;

const Header = styled.div`
  background: ${(props) => props.theme.colors.card};
  padding: 24px;
  border-radius: 12px;
  box-shadow: ${(props) => props.theme.shadow};
  margin-bottom: 24px;
`;

const PatientName = styled.h1`
  font-size: 1.8rem;
  color: ${(props) => props.theme.colors.text};
  margin: 0;
`;

const TabsContainer = styled.div`
  display: flex;
  gap: 4px;
  margin-bottom: 24px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
`;

const Tab = styled.button<{ $active: boolean }>`
  background: none;
  border: none;
  padding: 12px 24px;
  font-size: 1rem;
  font-weight: ${(props) => (props.$active ? "600" : "400")};
  color: ${(props) => (props.$active ? props.theme.colors.primary : props.theme.colors.gray)};
  border-bottom: 2px solid
    ${(props) => (props.$active ? props.theme.colors.primary : "transparent")};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s;

  &:hover {
    color: ${(props) => props.theme.colors.primary};
    background: ${(props) => props.theme.colors.input};
  }
`;

export default function PsychologistPatientDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState<
    "prontuario" | "diario" | "avaliacoes" | "dados" | "mapa" | "feedbacks"
  >("mapa");
  const [showForm, setShowForm] = useState(false);
  const [patientId, setPatientId] = useState<number | null>(null);
  const [patientName, setPatientName] = useState("");

  useEffect(() => {
    const statePatientId = location.state?.patientId;
    const stateName = location.state?.patientName;

    if (!statePatientId) {
      navigate("/psicologa/pacientes");
      return;
    }

    setPatientId(statePatientId);
    setPatientName(stateName || "Paciente");
  }, [location, navigate]);

  if (!patientId) return null;

  return (
    <Container>
      <TopBar>
        <BackButton to="/psicologa/pacientes" text="Voltar à lista de pacientes" />
      </TopBar>

      <Header>
        <PatientName>{patientName}</PatientName>
      </Header>

      <TabsContainer>
        <Tab
          $active={activeTab === "mapa"}
          onClick={() => setActiveTab("mapa")}
        >
          <Activity size={18} /> Mapa Clínico
        </Tab>
        <Tab
          $active={activeTab === "feedbacks"}
          onClick={() => setActiveTab("feedbacks")}
        >
          <MessageSquare size={18} /> Feedbacks
        </Tab>
        <Tab
          $active={activeTab === "prontuario"}
          onClick={() => setActiveTab("prontuario")}
        >
          <FileText size={18} /> Prontuário
        </Tab>
        <Tab
          $active={activeTab === "diario"}
          onClick={() => setActiveTab("diario")}
        >
          <Book size={18} /> Diário de Humor
        </Tab>
        <Tab
          $active={activeTab === "avaliacoes"}
          onClick={() => setActiveTab("avaliacoes")}
        >
          <ClipboardList size={18} /> Avaliações
        </Tab>
        <Tab
          $active={activeTab === "dados"}
          onClick={() => setActiveTab("dados")}
        >
          <User size={18} /> Dados Pessoais
        </Tab>
      </TabsContainer>

      {activeTab === "mapa" && <ClinicalMap patientId={patientId} />}

      {activeTab === "feedbacks" && (
        <FeedbacksTab patientId={patientId} />
      )}

      {activeTab === "avaliacoes" && (
        <AssessmentHistory patientId={patientId} />
      )}

      {activeTab === "prontuario" && (
        <>
          {showForm ? (
            <MedicalRecordForm
              patientId={patientId}
              onSuccess={() => setShowForm(false)}
              onCancel={() => setShowForm(false)}
            />
          ) : (
            <MedicalRecordList
              patientId={patientId}
              onCreateNew={() => setShowForm(true)}
            />
          )}
        </>
      )}

      {activeTab === "diario" && (
        <DiarioHumorTab patientId={patientId} />
      )}

      {activeTab === "dados" && (
        <DadosPessoaisTab patientId={patientId} />
      )}
    </Container>
  );
}
