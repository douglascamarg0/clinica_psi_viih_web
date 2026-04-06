import React from "react";
import styled from "styled-components";
import { FileText, Pill, BookOpen, User, Clock, AlertCircle, Phone } from "lucide-react";
import { PatientSettings } from "../../../../services/patients/patients.service";

const Card = styled.div`
  background: ${(props) => props.theme.colors.card};
  padding: 20px;
  border-radius: 16px;
  box-shadow: ${(props) => props.theme.shadow};
  border: 1px solid ${(props) => props.theme.colors.border};
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Title = styled.h3`
  font-size: 1rem;
  color: ${(props) => props.theme.colors.text};
  margin: 0;
`;

const InfoItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Label = styled.span`
  font-size: 0.8rem;
  color: ${(props) => props.theme.colors.gray};
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const Value = styled.span`
  font-size: 0.9rem;
  color: ${(props) => props.theme.colors.text};
`;

const EmptyValue = styled.span`
  font-size: 0.9rem;
  color: ${(props) => props.theme.colors.gray};
  font-style: italic;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const MedicationWarning = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: ${(props) => props.theme.isDark ? "rgba(245, 158, 11, 0.1)" : "#fef3c7"};
  border-radius: 8px;
  font-size: 0.85rem;
  color: ${(props) => props.theme.isDark ? "#fbbf24" : "#d97706"};
`;

interface ClinicalSummaryProps {
  settings: PatientSettings | null;
}

export const ClinicalSummary: React.FC<ClinicalSummaryProps> = ({ settings }) => {
  if (!settings) {
    return (
      <Card>
        <Header>
          <Title>Resumo Clínico</Title>
        </Header>
        <EmptyValue>Nenhum dado clínico cadastrado</EmptyValue>
      </Card>
    );
  }

  return (
    <Card>
      <Header>
        <FileText size={18} />
        <Title>Resumo Clínico</Title>
      </Header>

      {settings.isUnderMedication && (
        <MedicationWarning>
          <AlertCircle size={16} />
          Em uso de medicação: {settings.medicationDetails || "Não especificado"}
        </MedicationWarning>
      )}

      <InfoGrid>
        <InfoItem>
          <Label>
            <FileText size={14} />
            Queixa Principal
          </Label>
          {settings.mainComplaint ? (
            <Value>{settings.mainComplaint}</Value>
          ) : (
            <EmptyValue>Não informada</EmptyValue>
          )}
        </InfoItem>

        <InfoItem>
          <Label>
            <BookOpen size={14} />
            Histórico de Terapia
          </Label>
          {settings.therapyHistory ? (
            <Value>{settings.therapyHistory}</Value>
          ) : (
            <EmptyValue>Não informado</EmptyValue>
          )}
        </InfoItem>

        <InfoItem>
          <Label>
            <User size={14} />
            Profissão
          </Label>
          {settings.occupation ? (
            <Value>{settings.occupation}</Value>
          ) : (
            <EmptyValue>Não informada</EmptyValue>
          )}
        </InfoItem>

        <InfoItem>
          <Label>
            <Clock size={14} />
            Estado Civil
          </Label>
          {settings.maritalStatus ? (
            <Value>{settings.maritalStatus}</Value>
          ) : (
            <EmptyValue>Não informado</EmptyValue>
          )}
        </InfoItem>

        <InfoItem>
          <Label>
            <Phone size={14} />
            Contato de Emergência
          </Label>
          {settings.emergencyContactName || settings.emergencyContactPhone ? (
            <Value>
              {settings.emergencyContactName} - {settings.emergencyContactPhone}
            </Value>
          ) : (
            <EmptyValue>Não cadastrado</EmptyValue>
          )}
        </InfoItem>

        <InfoItem>
          <Label>
            <Pill size={14} />
            Medicação
          </Label>
          {settings.isUnderMedication ? (
            <Value>{settings.medicationDetails || "Em uso"}</Value>
          ) : (
            <EmptyValue>Não faz uso</EmptyValue>
          )}
        </InfoItem>
      </InfoGrid>

      {settings.observations && (
        <InfoItem>
          <Label>
            <AlertCircle size={14} />
            Observações
          </Label>
          <Value>{settings.observations}</Value>
        </InfoItem>
      )}
    </Card>
  );
};
