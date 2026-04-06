import { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  Container,
  FormGroup,
  ErrorMessage,
  SearchContainer,
  SearchInput,
  PatientList,
  PatientItem,
  StepTitle,
  HistoryContainer,
  HistoryList,
  HistoryItem,
} from "./styles";
import { theme } from "../../../styles/theme";
import { Button } from "../../../components/button/Button";
import { BackButton } from "../../../components/backButton";
import { showAlert } from "../../../utils/sweetAlert";
import { isTimeConflict } from "../../../utils/dateUtils";
import usersService from "../../../services/users/users.service";
import consultationsService, {
  Consultation,
} from "../../../services/consultations/consultations.service";
import patientsService from "../../../services/patients/patients.service";
import { User } from "../../../services/auth/auth.service";
import {
  User as UserIcon,
  Calendar,
  Clock,
  CheckCircle,
  ChevronLeft,
  DollarSign,
} from "lucide-react";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { useAuth } from "../../../context/authContext/AuthContext";

export default function PsychologistScheduleAppointment() {
  const navigate = useNavigate();
  const { user } = useAuth();
  // Data States
  const [patients, setPatients] = useState<User[]>([]);
  const [allConsultations, setAllConsultations] = useState<Consultation[]>([]);
  const [patientHistory, setPatientHistory] = useState<Consultation[]>([]);
  const [patientPrice, setPatientPrice] = useState<number | null>(null);

  // Selection States
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<User | null>(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [customPrice, setCustomPrice] = useState<string>("");
  const [useCustomPrice, setUseCustomPrice] = useState(false);

  // UI States
  const [isLoading, setIsLoading] = useState(false);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);
  const [error, setError] = useState("");

  const loadInitialData = useCallback(async () => {
    try {
      setIsLoading(true);

      let patientsPromise;
      if (user?.id) {
        patientsPromise = usersService.getPatientsByPsychologist(+user.id);
      } else {
        patientsPromise = Promise.resolve({ status: false, data: [] });
      }

      const [patientsRes, consultationsRes] = await Promise.all([
        patientsPromise,
        consultationsService.findAll(),
      ]);

      if (patientsRes.status && patientsRes.data) setPatients(patientsRes.data);
      if (consultationsRes.status && consultationsRes.data)
        setAllConsultations(consultationsRes.data);
    } catch (err: any) {
      console.error("Error loading initial data:", err);
      setError("Erro ao carregar dados. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  const loadPatientPrice = async (patientId: number) => {
    try {
      const patientRes = await patientsService.findByUserId(patientId);
      if (patientRes.status && patientRes.data) {
        setPatientPrice(patientRes.data.sessionPrice || null);
      }
    } catch (err) {
      console.error("Error loading patient price:", err);
      setPatientPrice(null);
    }
  };

  const handlePatientSelect = async (patient: User) => {
    setSelectedPatient(patient);
    setPatientHistory([]);
    setDate("");
    setTime("");
    setCustomPrice("");
    setUseCustomPrice(false);
    
    await loadPatientPrice(patient.id);

    try {
      setIsHistoryLoading(true);
      const historyRes = await consultationsService.findByPatient(patient.id);
      if (historyRes.status && historyRes.data) {
        setPatientHistory(historyRes.data);
      }
    } catch (err) {
      console.error("Error loading patient history:", err);
    } finally {
      setIsHistoryLoading(false);
    }
  };

  const filteredPatients = useMemo(() => {
    return patients.filter(
      (p: User) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.email.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [patients, searchTerm]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient || !date || !time) return;

    try {
      setIsLoading(true);
      setError("");

      const scheduledAt = `${date}T${time}:00-03:00`;
      
      const consultationData: any = {
        patientId: selectedPatient.id,
        scheduledAt,
      };

      if (useCustomPrice && customPrice) {
        consultationData.price = parseFloat(customPrice);
      }

      const result = await consultationsService.create(consultationData);

      if (result.status && result.data) {
        await showAlert.success("Agendado!", "Consulta agendada com sucesso!");
        navigate("/psicologa/consultas");
      } else {
        showAlert.error("Erro", result.message || "Erro ao agendar consulta");
      }
    } catch (err: any) {
      setError("Erro ao agendar. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const finalPrice = useCustomPrice && customPrice ? parseFloat(customPrice) : (patientPrice || null);

  return (
    <Container>
      <BackButton />

      <h1 style={{ marginBottom: "24px" }}>Agendar Consulta</h1>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      {/* STEP 1: SELECT PATIENT */}
      <SearchContainer>
        <StepTitle>
          <UserIcon
            size={18}
            style={{ verticalAlign: "middle", marginRight: "8px" }}
          />{" "}
          1. Selecione o Paciente
        </StepTitle>
        <SearchInput
          placeholder="Buscar por nome ou e-mail..."
          value={searchTerm}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setSearchTerm(e.target.value)
          }
        />
        <PatientList>
          {isLoading ? (
            <LoadingSpinner size="30px" />
          ) : filteredPatients.length > 0 ? (
            filteredPatients.map((p) => (
              <PatientItem
                key={p.id}
                selected={selectedPatient?.id === p.id}
                onClick={() => handlePatientSelect(p)}
              >
                <div className="info">
                  <span>{p.name}</span>
                  <small>{p.email}</small>
                </div>
                {selectedPatient?.id === p.id ? (
                  <CheckCircle size={18} color={theme.colors.secondary} />
                ) : (
                  <Button
                    variant="outline"
                    style={{ padding: "4px 12px", fontSize: "12px" }}
                  >
                    Selecionar
                  </Button>
                )}
              </PatientItem>
            ))
          ) : (
            <div
              style={{ padding: "20px", textAlign: "center", color: "#999" }}
            >
              Nenhum paciente encontrado
            </div>
          )}
        </PatientList>
      </SearchContainer>

      {selectedPatient && (
        <>
          {/* PATIENT HISTORY (Optional view) */}
          {(isHistoryLoading || patientHistory.length > 0) && (
            <HistoryContainer>
              <h4>Últimas Consultas de {selectedPatient.name.split(" ")[0]}</h4>
              {isHistoryLoading ? (
                <LoadingSpinner size="25px" />
              ) : (
                <HistoryList>
                  {patientHistory.slice(0, 3).map((h) => (
                    <HistoryItem key={h.id}>
                      <span>
                        {new Date(h.scheduledAt).toLocaleDateString("pt-BR")} às{" "}
                        {new Date(h.scheduledAt).toLocaleTimeString("pt-BR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                      <span
                        style={{
                          color:
                            h.status === "Finalizado"
                              ? theme.colors.secondary
                              : theme.colors.primary,
                        }}
                      >
                        {h.status}
                      </span>
                    </HistoryItem>
                  ))}
                </HistoryList>
              )}
            </HistoryContainer>
          )}

          {/* STEP 2: SELECT DATE */}
          <FormGroup style={{ marginTop: "24px" }}>
            <StepTitle>
              <Calendar
                size={18}
                style={{ verticalAlign: "middle", marginRight: "8px" }}
              />{" "}
              2. Escolha a Data
            </StepTitle>
            <SearchInput
              type="date"
              value={date}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setDate(e.target.value);
                setTime("");
              }}
            />
          </FormGroup>

          {/* STEP 3: SELECT TIME (Only if date is selected) */}
          {date && (
            <FormGroup>
              <StepTitle>
                <Clock
                  size={18}
                  style={{ verticalAlign: "middle", marginRight: "8px" }}
                />{" "}
                3. Escolha o Horário
              </StepTitle>
              <SearchInput
                type="time"
                value={time}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setTime(e.target.value);
                  setError("");
                }}
              />
              {time && isTimeConflict(date, time, allConsultations) && (
                <ErrorMessage style={{ marginTop: "8px" }}>
                  Este horário conflita com uma consulta já agendada (as
                  consultas duram 1 hora).
                </ErrorMessage>
              )}
              <small
                style={{ color: theme.colors.gray, marginTop: "4px", display: "block" }}
              >
                Nota: Cada consulta tem duração de 1 hora.
              </small>
            </FormGroup>
          )}

          {/* STEP 4: PRICE */}
          {date && time && (
            <FormGroup style={{ marginTop: "24px" }}>
              <StepTitle>
                <DollarSign
                  size={18}
                  style={{ verticalAlign: "middle", marginRight: "8px" }}
                />{" "}
                4. Valor da Consulta
              </StepTitle>
              
              {patientPrice && (
                <div style={{ 
                  marginBottom: "12px", 
                  padding: "12px", 
                  background: theme.colors.light, 
                  borderRadius: "8px" 
                }}>
                <span style={{ color: theme.colors.gray }}>
                  Valor padrão do paciente: <strong>R$ {patientPrice.toFixed(2)}</strong>
                </span>
                </div>
              )}

              <label style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "8px", 
                cursor: "pointer",
                marginBottom: "12px"
              }}>
                <input
                  type="checkbox"
                  checked={useCustomPrice}
                  onChange={(e) => setUseCustomPrice(e.target.checked)}
                  style={{ width: "18px", height: "18px" }}
                />
                <span>Definir novo valor para esta consulta</span>
              </label>

              {useCustomPrice && (
                <SearchInput
                  type="number"
                  step="0.01"
                  value={customPrice}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    setCustomPrice(e.target.value);
                  }}
                  placeholder="Digite o valor da consulta (ex: 150.00)"
                />
              )}

              {finalPrice && (
                <div style={{ 
                  marginTop: "12px", 
                  padding: "12px", 
                  background: theme.colors.success, 
                  borderRadius: "8px",
                  color: theme.colors.text
                }}>
                  <strong>Valor desta consulta: R$ {finalPrice.toFixed(2)}</strong>
                </div>
              )}
            </FormGroup>
          )}

          {/* SUBMIT */}
          <Button
            onClick={handleSubmit}
            fullWidth
            disabled={
              !date ||
              !time ||
              isLoading ||
              isTimeConflict(date, time, allConsultations)
            }
            style={{ marginTop: "32px" }}
          >
            {isLoading ? "Processando..." : "Confirmar Agendamento"}
          </Button>
        </>
      )}
    </Container>
  );
}
