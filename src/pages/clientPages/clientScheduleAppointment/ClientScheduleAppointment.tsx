import { useState } from "react";
import { Link } from "react-router-dom";
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";
import { Input } from "../../../components/input/Input";
import { Textarea } from "../../../components/textArea/TextArea";
import { useAuth } from "../../../context/authContext/AuthContext";
import {
  Container,
  Header,
  CalendarWrapper,
  TimeGrid,
  TimeSlot,
  SummaryCard,
  SummaryTitle,
  SummaryItem,
  SubmitButton,
  SuccessMessage,
  FormGroup,
  Label,
  EmptyTimeMessage,
} from "./styles";
import {
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { showAlert } from "../../../utils/sweetAlert";
import { BackButton } from "../../../components/backButton";

// === DIAS DISPONÍVEIS (exemplo) ===
const availableDates = [
  new Date(2025, 10, 15),
  new Date(2025, 10, 16),
  new Date(2025, 10, 18),
  new Date(2025, 10, 20),
  new Date(2025, 10, 21),
  new Date(2025, 10, 22),
  new Date(2025, 10, 25),
  new Date(2025, 10, 26),
  new Date(2025, 10, 27),
];

// === HORÁRIOS POR DIA (exemplo) ===
const timeSlotsByDate: Record<string, string[]> = {
  "2025-11-15": ["09:00", "10:00", "14:00", "15:00", "16:00"],
  "2025-11-16": ["10:00", "11:00", "15:00", "16:00"],
  "2025-11-18": ["09:00", "11:00", "14:00", "17:00"],
  "2025-11-20": ["10:00", "14:00", "15:00"],
  "2025-11-21": ["09:00", "10:00", "16:00"],
  "2025-11-22": ["11:00", "14:00", "15:00", "17:00"],
  "2025-11-25": ["09:00", "10:00", "11:00", "14:00"],
  "2025-11-26": ["15:00", "16:00", "17:00"],
  "2025-11-27": ["09:00", "10:00", "14:00", "15:00", "16:00"],
};

export default function ScheduleAppointment() {
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const dateKey = selectedDate?.toISOString().split("T")[0] || "";
  const availableTimes = timeSlotsByDate[dateKey] || [];

  const isDateAvailable = (date: Date) => {
    return availableDates.some((d) => d.toDateString() === date.toDateString());
  };

  const handleDateChange = (date: Date | null) => {
    setSelectedDate(date);
    setSelectedTime("");
  };

  const handleSubmit = () => {
    if (selectedDate && selectedTime && reason.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        showAlert.success(
          "Agendado!",
          `Consulta agendada para ${selectedDate.toLocaleDateString(
            "pt-BR"
          )} às ${selectedTime}!`
        );
        setSelectedDate(null);
        setSelectedTime("");
        setReason("");
        setNotes("");
        setSubmitted(false);
      }, 1500);
    }
  };

return (
    <Container>
      <BackButton />
      <Header>
        <Calendar size={48} color="#4DB6AC" />
        <h1>Agendar Nova Consulta</h1>
        <p>Escolha um dia disponível e o horário ideal</p>
      </Header>

      {submitted && (
        <SuccessMessage>Agendamento realizado com sucesso!</SuccessMessage>
      )}
      <CalendarWrapper>
        <DatePicker
          selected={selectedDate}
          onChange={handleDateChange}
          minDate={new Date()}
          inline
          filterDate={isDateAvailable}
          highlightDates={availableDates}
          dayClassName={(date) =>
            isDateAvailable(date) ? "available-day" : "unavailable-day"
          }
          placeholderText="Selecione uma data"
        />

        {selectedDate ? (
          <TimeGrid>
            {Array.from({ length: 24 }, (_, i) => {
              const hour = `${i.toString().padStart(2, "0")}:00`;
              const isAvailable = availableTimes.includes(hour);
              const isSelected = selectedTime === hour;

              return (
                <TimeSlot
                  key={hour}
                  available={isAvailable}
                  selected={isSelected}
                  onClick={() => isAvailable && setSelectedTime(hour)}
                  disabled={!isAvailable}
                >
                  {isAvailable ? (
                    isSelected ? (
                      <CheckCircle size={16} />
                    ) : (
                      <Clock size={16} />
                    )
                  ) : (
                    <XCircle size={16} />
                  )}
                  {hour}
                </TimeSlot>
              );
            })}
          </TimeGrid>
        ) : (
          <EmptyTimeMessage>
            <Calendar size={40} />
            <p>Selecione uma data para ver os horários disponíveis</p>
          </EmptyTimeMessage>
        )}
      </CalendarWrapper>
      {selectedTime && selectedDate && (
        <SummaryCard>
          <SummaryTitle>Resumo do Agendamento</SummaryTitle>
          <SummaryItem>
            <strong>Data:</strong> {selectedDate.toLocaleDateString("pt-BR")}
          </SummaryItem>
          <SummaryItem>
            <strong>Horário:</strong> {selectedTime}
          </SummaryItem>
          <SummaryItem>
            <strong>Paciente:</strong> {user?.name}
          </SummaryItem>

          <FormGroup style={{ marginTop: "20px" }}>
            <Label>Motivo da Consulta *</Label>
            <Input
              placeholder="Ex: Ansiedade, acompanhamento..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </FormGroup>

          <FormGroup>
            <Label>Observações (opcional)</Label>
            <Textarea
              placeholder="Algo importante para a sessão..."
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </FormGroup>

          <SubmitButton
            onClick={handleSubmit}
            disabled={!reason.trim()}
            fullWidth
          >
            Confirmar Agendamento
          </SubmitButton>
        </SummaryCard>
      )}
    </Container>
  );
}
