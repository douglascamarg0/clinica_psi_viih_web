import { useState, useEffect, useCallback } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { FileText, Plus } from "lucide-react";
import { Button } from "../../../components/button/Button";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import medicalRecordService, {
  MedicalRecord,
} from "../../../services/medicalRecord/medicalRecord.service";
import styled from "styled-components";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;

  h2 {
    font-size: 1.5rem;
    color: #333;
  }
`;

const Timeline = styled.div`
  position: relative;
  padding-left: 20px;
  border-left: 2px solid #e0e0e0;
`;

const RecordCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  margin-bottom: 24px;
  position: relative;
  border: 1px solid #eee;

  &::before {
    content: "";
    position: absolute;
    left: -26px;
    top: 20px;
    width: 10px;
    height: 10px;
    background: #7c3aed;
    border-radius: 50%;
  }
`;

const RecordHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
  padding-bottom: 12px;

  .date {
    font-weight: 600;
    color: #333;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .meta {
    font-size: 0.9rem;
    color: #666;
  }
`;

const SOAPSection = styled.div`
  margin-bottom: 12px;

  h4 {
    font-size: 0.85rem;
    color: #666;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 4px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  p {
    font-size: 1rem;
    color: #333;
    line-height: 1.5;
    background: #f9fafb;
    padding: 12px;
    border-radius: 6px;
  }
`;

interface MedicalRecordListProps {
  patientId: number;
  onCreateNew: () => void;
}

export function MedicalRecordList({
  patientId,
  onCreateNew,
}: MedicalRecordListProps) {
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const loadRecords = useCallback(async () => {
    setLoading(true);
    const result = await medicalRecordService.getRecordsByPatient(patientId);
    if (result.status && result.data) {
      setRecords(result.data);
    }
    setLoading(false);
  }, [patientId]);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  if (loading) return <LoadingSpinner />;

  return (
    <Container>
      <Header>
        <h2>Histórico Clínico</h2>
        <Button onClick={onCreateNew}>
          <Plus size={18} /> Novo Prontuário
        </Button>
      </Header>

      {records.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>
          <FileText size={48} style={{ opacity: 0.2, marginBottom: "16px" }} />
          <p>Nenhum registro encontrado para este paciente.</p>
        </div>
      ) : (
        <Timeline>
          {records.map((record) => (
            <RecordCard key={record.id}>
              <RecordHeader>
                <div className="date">
                  <FileText size={18} color="#7c3aed" />
                  {format(new Date(record.date), "dd 'de' MMMM 'de' yyyy", {
                    locale: ptBR,
                  })}
                </div>
                <div className="meta">
                  Criado em {format(new Date(record.createdAt), "HH:mm")}
                </div>
              </RecordHeader>

              {record.subjective && (
                <SOAPSection>
                  <h4 style={{ color: "#eab308" }}>S - Subjetivo (Queixa)</h4>
                  <p>{record.subjective}</p>
                </SOAPSection>
              )}

              {record.objective && (
                <SOAPSection>
                  <h4 style={{ color: "#3b82f6" }}>
                    O - Objetivo (Observação)
                  </h4>
                  <p>{record.objective}</p>
                </SOAPSection>
              )}

              {record.assessment && (
                <SOAPSection>
                  <h4 style={{ color: "#ef4444" }}>A - Avaliação (Análise)</h4>
                  <p>{record.assessment}</p>
                </SOAPSection>
              )}

              {record.plan && (
                <SOAPSection>
                  <h4 style={{ color: "#10b981" }}>P - Plano (Conduta)</h4>
                  <p>{record.plan}</p>
                </SOAPSection>
              )}
            </RecordCard>
          ))}
        </Timeline>
      )}
    </Container>
  );
}
