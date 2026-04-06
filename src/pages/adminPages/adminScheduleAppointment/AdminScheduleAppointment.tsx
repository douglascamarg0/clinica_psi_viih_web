import { useState, useEffect, useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  User as UserIcon,
  Calendar,
  Clock,
  CheckCircle,
  Brain,
} from "lucide-react";
import { BackButton } from "../../../components/backButton";
import { theme } from "../../../styles/theme";
import { Button } from "../../../components/button/Button";
import { showAlert } from "../../../utils/sweetAlert";
import { isTimeConflict } from "../../../utils/dateUtils";
import usersService from "../../../services/users/users.service";
import consultationsService, {
  Consultation,
} from "../../../services/consultations/consultations.service";
import { User } from "../../../services/auth/auth.service";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import {
  Container,
  FormGroup,
  ErrorMessage,
  SearchContainer,
  SearchInput,
  UserList,
  UserItem,
  StepTitle,
} from "./styles";

export default function AdminScheduleAppointment() {
  const navigate = useNavigate();

  // Data States
  const [patients, setPatients] = useState<User[]>([]);
  const [psychologists, setPsychologists] = useState<User[]>([]);
  const [allConsultations, setAllConsultations] = useState<Consultation[]>([]);

  // Selection States
  const [selectedPatient, setSelectedPatient] = useState<User | null>(null);
  const [selectedPsychologist, setSelectedPsychologist] = useState<User | null>(
    null,
  );

  const [patientSearch, setPatientSearch] = useState("");
  const [psychologistSearch, setPsychologistSearch] = useState("");

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // UI States
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      setIsLoading(true);
      // Fetch Patients, Psychologists and Consultations
      const [patientsRes, psychologistsRes, consultationsRes] =
        await Promise.all([
          usersService.findByRole("pacient"),
          usersService.findByRole("psicologa"),
          consultationsService.findAll(),
        ]);

      if (patientsRes.status && patientsRes.data) setPatients(patientsRes.data);
      if (psychologistsRes.status && psychologistsRes.data)
        setPsychologists(psychologistsRes.data);
      if (consultationsRes.status && consultationsRes.data)
        setAllConsultations(consultationsRes.data);
    } catch (err: any) {
      console.error("Error loading data:", err);
      setError("Erro ao carregar dados. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const filteredPatients = useMemo(() => {
    return patients.filter(
      (p) =>
        p.name.toLowerCase().includes(patientSearch.toLowerCase()) ||
        p.email.toLowerCase().includes(patientSearch.toLowerCase()),
    );
  }, [patients, patientSearch]);

  const filteredPsychologists = useMemo(() => {
    return psychologists.filter(
      (p) =>
        p.name.toLowerCase().includes(psychologistSearch.toLowerCase()) ||
        p.email.toLowerCase().includes(psychologistSearch.toLowerCase()),
    );
  }, [psychologists, psychologistSearch]);

  const handleSubmit = async () => {
    if (!selectedPatient || !selectedPsychologist || !date || !time) return;

    try {
      setIsLoading(true);
      setError("");

      const scheduledAt = `${date}T${time}:00-03:00`;

      const result = await consultationsService.create({
        patientId: selectedPatient.id,
        psychologistId: selectedPsychologist.id, // Must pass this
        scheduledAt,
      });

      if (result.status && result.data) {
        await showAlert.success("Agendado!", "Consulta agendada com sucesso!");
        navigate("/admin/consultas");
      } else {
        showAlert.error("Erro", result.message || "Erro ao agendar consulta");
      }
    } catch (err: any) {
      setError("Erro ao agendar. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container>
      <div style={{ marginBottom: "20px" }}>
        <BackButton />
      </div>

      <h1 style={{ marginBottom: "24px", textAlign: "center" }}>
        Agendar Consulta (Admin)
      </h1>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      {/* STEP 1: SELECT PATIENT */}
      <SearchContainer>
        <StepTitle>
          <UserIcon
            size={18}
            style={{ verticalAlign: "middle", marginRight: "8px" }}
          />
          1. Selecione o Paciente
        </StepTitle>
        <SearchInput
          placeholder="Buscar paciente..."
          value={patientSearch}
          onChange={(e) => setPatientSearch(e.target.value)}
        />
        <UserList>
          {isLoading && patients.length === 0 ? (
            <LoadingSpinner size="30px" />
          ) : filteredPatients.length > 0 ? (
            filteredPatients.map((p) => (
              <UserItem
                key={p.id}
                selected={selectedPatient?.id === p.id}
                onClick={() => setSelectedPatient(p)}
              >
                <div className="info">
                  <span>{p.name}</span>
                  <small>{p.email}</small>
                </div>
                {selectedPatient?.id === p.id && (
                  <CheckCircle size={18} color={theme.colors.secondary} />
                )}
              </UserItem>
            ))
          ) : (
            <div
              style={{ padding: "20px", textAlign: "center", color: "#999" }}
            >
              Nenhum paciente encontrado
            </div>
          )}
        </UserList>
      </SearchContainer>

      {/* STEP 2: SELECT PSYCHOLOGIST (Only if Patient selected) */}
      {selectedPatient && (
        <SearchContainer>
          <StepTitle>
            <Brain
              size={18}
              style={{ verticalAlign: "middle", marginRight: "8px" }}
            />
            2. Selecione a Psicóloga
          </StepTitle>
          <SearchInput
            placeholder="Buscar psicóloga..."
            value={psychologistSearch}
            onChange={(e) => setPsychologistSearch(e.target.value)}
          />
          <UserList>
            {filteredPsychologists.length > 0 ? (
              filteredPsychologists.map((p) => (
                <UserItem
                  key={p.id}
                  selected={selectedPsychologist?.id === p.id}
                  onClick={() => setSelectedPsychologist(p)}
                >
                  <div className="info">
                    <span>{p.name}</span>
                    <small>{p.email}</small>
                  </div>
                  {selectedPsychologist?.id === p.id && (
                    <CheckCircle size={18} color={theme.colors.secondary} />
                  )}
                </UserItem>
              ))
            ) : (
              <div
                style={{ padding: "20px", textAlign: "center", color: "#999" }}
              >
                Nenhuma psicóloga encontrada
              </div>
            )}
          </UserList>
        </SearchContainer>
      )}

      {/* STEP 3: DATE & TIME */}
      {selectedPatient && selectedPsychologist && (
        <>
          <FormGroup>
            <StepTitle>
              <Calendar
                size={18}
                style={{ verticalAlign: "middle", marginRight: "8px" }}
              />
              3. Escolha a Data
            </StepTitle>
            <SearchInput
              type="date"
              value={date}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => {
                setDate(e.target.value);
                setTime("");
              }}
            />
          </FormGroup>

          {date && (
            <FormGroup>
              <StepTitle>
                <Clock
                  size={18}
                  style={{ verticalAlign: "middle", marginRight: "8px" }}
                />
                4. Escolha o Horário
              </StepTitle>
              <SearchInput
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
              {time && isTimeConflict(date, time, allConsultations) && (
                <ErrorMessage style={{ marginTop: "8px" }}>
                  Conflito de horário! Já existe uma consulta neste horário
                  (duração 1h).
                </ErrorMessage>
              )}
            </FormGroup>
          )}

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
