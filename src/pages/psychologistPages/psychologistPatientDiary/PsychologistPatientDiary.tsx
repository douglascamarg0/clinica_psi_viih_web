import { useState, useEffect } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isToday,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Container,
  Header,
  Title,
  CalendarGrid,
  CalendarHeader,
  DayName,
  DayCell,
  MoodButton,
  MoodLegend,
  MoodItem,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalClose,
  DesktopText,
  MobileIcon,
} from "../../clientPages/clientDiary/styles";
import {
  Smile,
  Frown,
  Meh,
  Laugh,
  Cloud,
  Calendar,
  ChevronRight,
  ChevronLeft,
  AlertCircle,
} from "lucide-react";
import { Button } from "../../../components/button/Button";
import diaryService from "../../../services/diary/diary.service";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { showAlert } from "../../../utils/sweetAlert";
import { BackButton } from "../../../components/backButton";

const moodConfig = {
  excellent: { label: "Excelente", icon: Laugh, color: "#10b981" },
  good: { label: "Bom", icon: Smile, color: "#3b82f6" },
  okay: { label: "Ok", icon: Meh, color: "#f59e0b" },
  bad: { label: "Ruim", icon: Frown, color: "#ef4444" },
  awful: { label: "Péssimo", icon: Cloud, color: "#6b7280" },
};

export default function PsychologistPatientDiary() {
  const location = useLocation();
  const navigate = useNavigate();
  const [entries, setEntries] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedEntry, setSelectedEntry] = useState<any | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const [patientName, setPatientName] = useState("");

  useEffect(() => {
    const patientId = location.state?.patientId;
    const name = location.state?.patientName;

    if (!patientId) {
      showAlert.error("Erro", "Paciente não identificado.");
      navigate("/psicologa/pacientes");
      return;
    }

    setPatientName(name || "Paciente");
    loadEntries(patientId);
  }, [location.state, navigate]);

  const loadEntries = async (patientId: number) => {
    try {
      setLoading(true);
      const result = await diaryService.findByPatient(patientId);
      if (result.status && result.data) {
        setEntries(result.data);
      }
    } catch (error) {
      console.error("Erro ao carregar diário:", error);
      showAlert.error(
        "Erro",
        "Não foi possível carregar o diário do paciente.",
      );
    } finally {
      setLoading(false);
    }
  };

  const start = startOfMonth(currentMonth);
  const end = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start, end });

  const getEntryForDate = (date: Date) => {
    const formattedDate = format(date, "yyyy-MM-dd");
    return entries.find((e) => e.date === formattedDate);
  };

  const openModal = (date: Date) => {
    const entry = getEntryForDate(date);
    if (entry) {
      setSelectedDate(date);
      setSelectedEntry(entry);
    }
  };

  const closeModal = () => {
    setSelectedDate(null);
    setSelectedEntry(null);
  };

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentMonth((prev) =>
      direction === "prev"
        ? new Date(prev.getFullYear(), prev.getMonth() - 1)
        : new Date(prev.getFullYear(), prev.getMonth() + 1),
    );
  };

  if (loading) return <LoadingSpinner fullPage />;

  return (
    <Container>
      <BackButton />
      <Header>
        <Title>Diário de Humor: {patientName}</Title>
        <p>Acompanhamento do bem-estar do paciente</p>
      </Header>

      <CalendarHeader>
        <Button variant="outline" onClick={() => navigateMonth("prev")}>
          <DesktopText>Anterior</DesktopText>
          <MobileIcon>
            <ChevronLeft size={20} />
          </MobileIcon>
        </Button>
        <h3>{format(currentMonth, "MMMM yyyy", { locale: ptBR })}</h3>
        <Button variant="outline" onClick={() => navigateMonth("next")}>
          <DesktopText>Próximo</DesktopText>
          <MobileIcon>
            <ChevronRight size={20} />
          </MobileIcon>
        </Button>
      </CalendarHeader>

      <CalendarGrid>
        {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((day) => (
          <DayName key={day}>{day}</DayName>
        ))}

        {Array.from({ length: start.getDay() }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {days.map((day) => {
          const entry = getEntryForDate(day);
          const mood = entry?.mood;
          const isCurrentMonth = isSameMonth(day, currentMonth);

          const renderMoodIcon = () => {
            if (!mood) return null;
            const Icon = moodConfig[mood as keyof typeof moodConfig]?.icon;
            return Icon ? <Icon size={20} /> : null;
          };

          return (
            <DayCell
              key={day.toISOString()}
              $isToday={isToday(day)}
              $isCurrentMonth={isCurrentMonth}
              onClick={() => openModal(day)}
              style={{
                cursor: entry ? "pointer" : "default",
                border:
                  entry?.riskLevel === "high"
                    ? "2px solid #ef4444"
                    : entry?.riskLevel === "medium"
                      ? "2px solid #f59e0b"
                      : undefined,
              }}
            >
              <span className="date">{format(day, "d")}</span>
              {entry?.riskLevel === "high" && (
                <div
                  style={{
                    position: "absolute",
                    top: 4,
                    right: 4,
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#ef4444",
                  }}
                />
              )}
              {renderMoodIcon() && mood && (
                <MoodButton mood={mood as any}>{renderMoodIcon()}</MoodButton>
              )}
            </DayCell>
          );
        })}
      </CalendarGrid>

      <MoodLegend>
        {Object.entries(moodConfig).map(([key, config]) => {
          const Icon = config.icon;
          return (
            <MoodItem key={key}>
              {Icon && <Icon size={18} color={config.color} />}
              <span>{config.label}</span>
            </MoodItem>
          );
        })}
      </MoodLegend>

      {selectedDate && selectedEntry && (
        <ModalOverlay onClick={closeModal}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h3>
                <Calendar size={20} />
                {format(selectedDate, "EEEE, d 'de' MMMM", { locale: ptBR })}
              </h3>
              <ModalClose onClick={closeModal}>×</ModalClose>
            </ModalHeader>

            <div
              style={{
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                alignItems: "center",
              }}
            >
              {(() => {
                const config =
                  moodConfig[selectedEntry.mood as keyof typeof moodConfig];
                const Icon = config?.icon;
                return (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    {Icon && (
                      <div
                        style={{
                          width: "60px",
                          height: "60px",
                          borderRadius: "50%",
                          background: config.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "white",
                        }}
                      >
                        <Icon size={32} />
                      </div>
                    )}
                    <h3 style={{ margin: 0, color: config.color }}>
                      {config.label}
                    </h3>
                  </div>
                );
              })()}
            </div>

            {selectedEntry.riskLevel && selectedEntry.riskLevel !== "none" && (
              <div
                style={{
                  padding: "12px 16px",
                  background:
                    selectedEntry.riskLevel === "high" ? "#fef2f2" : "#fffbeb",
                  border: `1px solid ${selectedEntry.riskLevel === "high" ? "#ef4444" : "#f59e0b"}`,
                  borderRadius: "8px",
                  margin: "0 24px 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <AlertCircle
                  size={24}
                  color={
                    selectedEntry.riskLevel === "high" ? "#ef4444" : "#f59e0b"
                  }
                />
                <div>
                  <strong
                    style={{
                      color:
                        selectedEntry.riskLevel === "high"
                          ? "#ef4444"
                          : "#f59e0b",
                    }}
                  >
                    {selectedEntry.riskLevel === "high"
                      ? "Alerta de Alto Risco"
                      : "Alerta de Risco Moderado/Baixo"}
                  </strong>
                  <p
                    style={{ margin: 0, fontSize: "0.9rem", color: "#4b5563" }}
                  >
                    Palavras-chave detectadas: {selectedEntry.riskFlags}
                  </p>
                </div>
              </div>
            )}

            <div style={{ padding: "0 24px 24px" }}>
              <h4 style={{ marginBottom: "8px", color: "#666" }}>Anotação:</h4>
              <div
                style={{
                  padding: "16px",
                  background: "#f9f9f9",
                  borderRadius: "8px",
                  border: "1px solid #eee",
                  minHeight: "100px",
                  lineHeight: "1.5",
                }}
              >
                {selectedEntry.note || "Sem anotação para este dia."}
              </div>
            </div>
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
}
