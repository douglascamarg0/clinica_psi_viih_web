import React from "react";
import styled from "styled-components";
import { MoodChart } from "../../../clientPages/clientDashboard/components/MoodChart";
import { GoalsWidget } from "../../../clientPages/clientDashboard/components/GoalsWidget";
import { useClinicalMapData, calculateRiskAnalysis, calculateClinicalStats } from "./clinicalMapHooks";
import { PatientInfoCard } from "./PatientInfoCard";
import { RiskIndicator } from "./RiskIndicator";
import { ClinicalSummary } from "./ClinicalSummary";
import { ConsultationTimeline } from "./ConsultationTimeline";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const SidePanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const LoadingContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  color: ${(props) => props.theme.colors.gray};
`;

const ErrorContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  color: ${(props) => props.theme.isDark ? "#f87171" : "#ef4444"};
`;

interface ClinicalMapProps {
  patientId: number;
}

export const ClinicalMap: React.FC<ClinicalMapProps> = ({ patientId }) => {
  const { data, loading, error } = useClinicalMapData(patientId);

  if (loading) {
    return <LoadingContainer>Carregando mapa clínico...</LoadingContainer>;
  }

  if (error || !data) {
    return <ErrorContainer>{error || "Erro ao carregar dados"}</ErrorContainer>;
  }

  const riskAnalysis = calculateRiskAnalysis(data.diaryEntries);
  const stats = calculateClinicalStats(data);

  return (
    <Container>
      <PatientInfoCard
        patient={data.patient}
        patientSettings={data.patientSettings}
        stats={stats}
      />

      <Grid>
        <Section>
          <MoodChart patientId={patientId} />
          <ConsultationTimeline consultations={data.consultations} />
        </Section>

        <SidePanel>
          <RiskIndicator analysis={riskAnalysis} />
          <ClinicalSummary settings={data.patientSettings} />
          <GoalsWidget patientId={patientId} />
        </SidePanel>
      </Grid>
    </Container>
  );
};
