// src/pages/Diary/Diary.tsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isToday,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  Container,
  Header,
  BackLink,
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
} from "./styles";
import {
  Smile,
  Frown,
  Meh,
  Laugh,
  Heart,
  Zap,
  Cloud,
  Sun,
  Calendar,
} from "lucide-react";
import { Button } from "../../../components/button/Button";

interface MoodEntry {
  date: string;
  mood: "excellent" | "good" | "okay" | "bad" | "awful";
  note?: string;
}

const moodConfig = {
  excellent: { label: "Excelente", icon: Laugh, color: "#10b981" },
  good: { label: "Bom", icon: Smile, color: "#3b82f6" },
  okay: { label: "Ok", icon: Meh, color: "#f59e0b" },
  bad: { label: "Ruim", icon: Frown, color: "#ef4444" },
  awful: { label: "Péssimo", icon: Cloud, color: "#6b7280" },
};

export default function ClientDiary() {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedMood, setSelectedMood] = useState<MoodEntry["mood"] | null>(
    null
  );
  const [note, setNote] = useState("");
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Carregar do localStorage
  useEffect(() => {
    const saved = localStorage.getItem("moodDiary");
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  // Salvar no localStorage
  useEffect(() => {
    localStorage.setItem("moodDiary", JSON.stringify(entries));
  }, [entries]);

  const start = startOfMonth(currentMonth);
  const end = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start, end });

  const getEntryForDate = (date: Date) => {
    return entries.find((e) => e.date === format(date, "yyyy-MM-dd"));
  };

  const handleSave = () => {
    if (!selectedDate || !selectedMood) return;

    const dateStr = format(selectedDate, "yyyy-MM-dd");
    const newEntry: MoodEntry = {
      date: dateStr,
      mood: selectedMood,
      note: note.trim() || undefined,
    };

    setEntries((prev) => {
      const filtered = prev.filter((e) => e.date !== dateStr);
      return [...filtered, newEntry];
    });

    closeModal();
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
        : new Date(prev.getFullYear(), prev.getMonth() + 1)
    );
  };

  const renderMoodIcon = (mood: MoodEntry["mood"]) => {
    const Icon = moodConfig[mood].icon;
    return Icon ? <Icon size={20} /> : null;
  };

  return (
    <Container>
      <BackLink to="/cliente">Voltar</BackLink>
      <Header>
        <Title>Diário de Humor</Title>
        <p>Acompanhe seu bem-estar dia a dia</p>
      </Header>

      <CalendarHeader>
        <Button variant="outline" onClick={() => navigateMonth("prev")}>
          Anterior
        </Button>
        <h3>{format(currentMonth, "MMMM yyyy", { locale: ptBR })}</h3>
        <Button variant="outline" onClick={() => navigateMonth("next")}>
          Próximo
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
            const Icon = moodConfig[mood].icon;
            return Icon ? <Icon size={20} /> : null;
          };

          return (
            <DayCell
              key={day.toISOString()}
              $isToday={isToday(day)}
              $isCurrentMonth={isCurrentMonth}
              onClick={() => setSelectedDate(day)}
            >
              <span className="date">{format(day, "d")}</span>
              {renderMoodIcon() && (
                <MoodButton mood={mood!}>{renderMoodIcon()}</MoodButton>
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
                    onClick={() => setSelectedMood(key as MoodEntry["mood"])}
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

            <SaveButton onClick={handleSave} disabled={!selectedMood} fullWidth>
              Salvar Humor
            </SaveButton>
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
}
