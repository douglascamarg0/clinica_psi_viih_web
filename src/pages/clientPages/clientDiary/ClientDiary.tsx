import { useState, useEffect, useCallback } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  isAfter,
  startOfDay,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import { Link } from "react-router-dom";
import { useTheme } from "styled-components";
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
  MoodSelector,
  MoodOption,
  TextArea,
  SaveButton,
  DesktopText,
  MobileIcon,
} from "./styles";
import {
  Smile,
  Frown,
  Meh,
  Laugh,
  Cloud,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "../../../components/button/Button";
import diaryService, {
  CreateDiaryEntryDto,
} from "../../../services/diary/diary.service";
import { useAuth } from "../../../context/authContext/AuthContext";
import { showAlert } from "../../../utils/sweetAlert";
import { BackButton } from "../../../components/backButton";

const moodConfig = {
  excellent: { label: "Excelente", icon: Laugh, color: "#10b981" },
  good: { label: "Bom", icon: Smile, color: "#3b82f6" },
  okay: { label: "Ok", icon: Meh, color: "#f59e0b" },
  bad: { label: "Ruim", icon: Frown, color: "#ef4444" },
  awful: { label: "Péssimo", icon: Cloud, color: "#6b7280" },
};

export default function ClientDiary() {
  const theme = useTheme();
  const { user } = useAuth();
  const [entries, setEntries] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [loading, setLoading] = useState(false);

  const loadEntries = useCallback(async () => {
    if (!user) return;
    try {
      const result = await diaryService.findByPatient(+user.id);
      if (result.status && result.data) {
        setEntries(result.data);
      }
    } catch (error) {
      console.error("Erro ao carregar diário:", error);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      loadEntries();
    }
  }, [user, loadEntries]);

  const start = startOfMonth(currentMonth);
  const end = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start, end });

  const getEntryForDate = (date: Date) => {
    const formattedDate = format(date, "yyyy-MM-dd");
    return entries.find((e) => e.date === formattedDate);
  };

  const handleSave = async () => {
    if (!selectedDate || !selectedMood || !user) return;

    const dateStr = format(selectedDate, "yyyy-MM-dd");
    const data: CreateDiaryEntryDto = {
      date: dateStr,
      mood: selectedMood as any,
      note: note.trim() || undefined,
      patientId: +user.id,
    };

    try {
      setLoading(true);
      const result = await diaryService.create(data);
      if (result.status) {
        // Atualiza lista localmente ou recarrega
        loadEntries();
        closeModal();
        showAlert.success("Sucesso", "Diário salvo com sucesso!");
      } else {
        showAlert.error("Erro", result.message || "Erro ao salvar.");
      }
    } catch (error) {
      showAlert.error("Erro", "Erro de conexão.");
    } finally {
      setLoading(false);
    }
  };

  const openModal = (date: Date) => {
    // Bloquear datas futuras
    if (isAfter(startOfDay(date), startOfDay(new Date()))) {
      showAlert.warning(
        "Atenção",
        "Você não pode preencher o diário para datas futuras.",
      );
      return;
    }

    const entry = getEntryForDate(date);
    setSelectedDate(date);
    if (entry) {
      setSelectedMood(entry.mood);
      setNote(entry.note || "");
    } else {
      setSelectedMood(null);
      setNote("");
    }
  };

  const closeModal = () => {
    setSelectedDate(null);
    setSelectedMood(null);
    setNote("");
  };

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentMonth((prev) =>
      direction === "prev"
        ? new Date(prev.getFullYear(), prev.getMonth() - 1)
        : new Date(prev.getFullYear(), prev.getMonth() + 1),
    );
  };

return (
    <Container>
      <BackButton />
      <Header>
        <Title>Diário de Humor</Title>
        <p>Acompanhe seu bem-estar dia a dia</p>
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
          const isFuture = isAfter(startOfDay(day), startOfDay(new Date()));
          const hasEntry = !!entry;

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
              $hasEntry={hasEntry}
              $isFuture={isFuture}
              onClick={() => openModal(day)}
            >
              <span className="date">{format(day, "d")}</span>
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

      {/* Modal */}
      {selectedDate && (
        <ModalOverlay onClick={closeModal}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h3>
                <Calendar size={20} />
                {format(selectedDate, "EEEE, d 'de' MMMM", { locale: ptBR })}
              </h3>
              <ModalClose onClick={closeModal}>×</ModalClose>
            </ModalHeader>

            <MoodSelector>
              {Object.entries(moodConfig).map(([key, config]) => {
                const Icon = config.icon;
                const isSelected = selectedMood === key;
                return (
                  <MoodOption
                    key={key}
                    $selected={isSelected}
                    $color={config.color}
                    onClick={() => setSelectedMood(key)}
                  >
                    {Icon && <Icon size={32} />}
                    <span>{config.label}</span>
                  </MoodOption>
                );
              })}
            </MoodSelector>

            <TextArea
              placeholder="Como foi seu dia? (opcional)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={4}
            />

            <SaveButton
              onClick={handleSave}
              disabled={!selectedMood || loading}
              fullWidth
            >
              {loading ? "Salvando..." : "Salvar Humor"}
            </SaveButton>
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
}
