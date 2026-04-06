import { useState, useEffect } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  eachDayOfInterval as eachDayBetween,
  differenceInDays,
  startOfDay,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import styled, { useTheme } from "styled-components";
import {
  Smile,
  Frown,
  Meh,
  Laugh,
  Cloud,
  Calendar,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Info,
} from "lucide-react";
import { Button } from "../../../../components/button/Button";
import diaryService from "../../../../services/diary/diary.service";
import usersService from "../../../../services/users/users.service";
import { LoadingSpinner } from "../../../../components/loading/LoadingSpinner";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
`;

const HeaderInfo = styled.div`
  h3 {
    margin: 0;
    color: ${(props) => props.theme.colors.text};
    font-size: 1.3rem;
  }
  p {
    margin: 4px 0 0;
    color: ${(props) => props.theme.colors.gray};
    font-size: 0.9rem;
  }
`;

const CalendarNav = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const MonthTitle = styled.h3`
  margin: 0;
  color: ${(props) => props.theme.colors.text};
  min-width: 180px;
  text-align: center;
`;

const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
`;

const DayName = styled.div`
  text-align: center;
  font-weight: 600;
  font-size: 0.8rem;
  color: ${(props) => props.theme.colors.gray};
  padding: 8px;
`;

const DayCell = styled.div<{ $isToday: boolean; $hasEntry: boolean; $isEmpty: boolean; $isMissed: boolean }>`
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  position: relative;
  cursor: ${(props) => (props.$hasEntry ? "pointer" : "default")};
  transition: all 0.2s;
  background: ${(props) => {
    if (props.$isMissed) return props.theme.isDark ? "rgba(239, 68, 68, 0.1)" : "#fef2f2";
    if (props.$isToday) return props.theme.colors.primary + "20";
    if (props.$isEmpty) return "transparent";
    return props.theme.colors.input;
  }};
  border: ${(props) => 
    props.$isToday ? `2px solid ${props.theme.colors.primary}` : 
    props.$isMissed ? `2px solid ${props.theme.isDark ? "#f87171" : "#ef4444"}` : 
    "1px solid " + props.theme.colors.border
  };
  opacity: ${(props) => (props.$isEmpty ? 0.3 : 1)};

  &:hover {
    ${(props) => props.$hasEntry && `
      transform: scale(1.05);
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    `}
  }
`;

const DayNumber = styled.span<{ $isToday: boolean }>`
  font-size: 0.9rem;
  font-weight: ${(props) => (props.$isToday ? "700" : "500")};
  color: ${(props) => props.theme.colors.text};
`;

const MoodIcon = styled.div`
  margin-top: 2px;
`;

const LegendContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 16px;
  background: ${(props) => props.theme.colors.card};
  border-radius: 12px;
  border: 1px solid ${(props) => props.theme.colors.border};
`;

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  color: ${(props) => props.theme.colors.gray};
`;

const LegendDot = styled.div<{ $color: string }>`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${(props) => props.$color};
`;

const StatsRow = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
`;

const StatCard = styled.div`
  flex: 1;
  min-width: 150px;
  padding: 16px;
  background: ${(props) => props.theme.colors.card};
  border-radius: 12px;
  border: 1px solid ${(props) => props.theme.colors.border};
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const StatValue = styled.span`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${(props) => props.theme.colors.primary};
`;

const StatLabel = styled.span`
  font-size: 0.8rem;
  color: ${(props) => props.theme.colors.gray};
  margin-top: 4px;
`;

const MoodDot = styled.div<{ $color: string }>`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: ${(props) => props.$color};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const MoodLabel = styled.span`
  font-size: 0.8rem;
  color: ${(props) => props.theme.colors.text};
`;

const moodConfig = {
  excellent: { label: "Excelente", icon: Laugh, color: "#10b981" },
  good: { label: "Bom", icon: Smile, color: "#3b82f6" },
  okay: { label: "Ok", icon: Meh, color: "#f59e0b" },
  bad: { label: "Ruim", icon: Frown, color: "#ef4444" },
  awful: { label: "Péssimo", icon: Cloud, color: "#6b7280" },
};

interface DiaryEntry {
  id: number;
  date: string;
  mood: string;
  note?: string;
  riskLevel?: string;
  riskFlags?: string;
}

interface DiarioHumorTabProps {
  patientId: number;
}

export const DiarioHumorTab: React.FC<DiarioHumorTabProps> = ({ patientId }) => {
  const theme = useTheme();
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const [patientCreatedAt, setPatientCreatedAt] = useState<Date | null>(null);

  useEffect(() => {
    loadData();
  }, [patientId]);

  const loadData = async () => {
    try {
      setLoading(true);
      
      const [userRes, entriesRes] = await Promise.all([
        usersService.findOne(patientId),
        diaryService.findByPatient(patientId)
      ]);

      if (userRes.data) {
        setPatientCreatedAt(new Date(userRes.data.createdAt));
      }

      if (entriesRes.status && entriesRes.data) {
        setEntries(entriesRes.data);
      }
    } catch (error) {
      console.error("Error loading diary data", error);
    } finally {
      setLoading(false);
    }
  };

  const getEntryForDate = (date: Date) => {
    const formattedDate = format(date, "yyyy-MM-dd");
    return entries.find((e) => e.date === formattedDate);
  };

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentMonth((prev) =>
      direction === "prev"
        ? new Date(prev.getFullYear(), prev.getMonth() - 1)
        : new Date(prev.getFullYear(), prev.getMonth() + 1),
    );
  };

  const getMissedDays = () => {
    if (!patientCreatedAt) return new Set<string>();
    
    const missed = new Set<string>();
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const today = startOfDay(new Date());
    
    const startDate = patientCreatedAt > monthStart ? patientCreatedAt : monthStart;
    
    const daysBetween = eachDayBetween({ start: startDate, end: today > monthEnd ? monthEnd : today });
    
    daysBetween.forEach(day => {
      const dateStr = format(day, "yyyy-MM-dd");
      const hasEntry = entries.some(e => e.date === dateStr);
      if (!hasEntry) {
        missed.add(dateStr);
      }
    });
    
    return missed;
  };

  const start = startOfMonth(currentMonth);
  const end = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start, end });
  const missedDays = getMissedDays();
  
  const firstDayOfMonth = start.getDay();

  const stats = {
    totalDays: entries.length,
    avgMood: entries.length > 0 
      ? Object.entries(
          entries.reduce((acc, e) => {
            acc[e.mood] = (acc[e.mood] || 0) + 1;
            return acc;
          }, {} as Record<string, number>)
        ).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A"
      : "N/A",
    missedDays: missedDays.size,
  };

  const currentYear = new Date().getFullYear();
  const isCurrentMonth = currentMonth.getMonth() === new Date().getMonth() && 
                        currentMonth.getFullYear() === currentYear;

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Container>
      <StatsRow>
        <StatCard>
          <StatValue>{stats.totalDays}</StatValue>
          <StatLabel>Dias Registrados</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{stats.missedDays}</StatValue>
          <StatLabel>Dias sem Registro</StatLabel>
        </StatCard>
        <StatCard>
          <MoodDot $color={moodConfig[stats.avgMood as keyof typeof moodConfig]?.color || "#ccc"}>
            {moodConfig[stats.avgMood as keyof typeof moodConfig]?.icon && 
              (() => {
                const Icon = moodConfig[stats.avgMood as keyof typeof moodConfig].icon;
                return <Icon size={12} />;
              })()}
          </MoodDot>
          <StatLabel>{moodConfig[stats.avgMood as keyof typeof moodConfig]?.label || "N/A"}</StatLabel>
        </StatCard>
      </StatsRow>

      <Header>
        <HeaderInfo>
          <h3>Diário de Humor</h3>
          <p>Visualize o humor do paciente por dia</p>
        </HeaderInfo>
        
        <CalendarNav>
          <Button variant="outline" onClick={() => navigateMonth("prev")}>
            <ChevronLeft size={18} />
          </Button>
          <MonthTitle>{format(currentMonth, "MMMM yyyy", { locale: ptBR })}</MonthTitle>
          <Button 
            variant="outline" 
            onClick={() => navigateMonth("next")}
            disabled={isCurrentMonth}
          >
            <ChevronRight size={18} />
          </Button>
        </CalendarNav>
      </Header>

      <CalendarGrid>
        {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((day) => (
          <DayName key={day}>{day}</DayName>
        ))}

        {Array.from({ length: firstDayOfMonth }).map((_, i) => (
          <DayCell key={`empty-${i}`} $isToday={false} $hasEntry={false} $isEmpty $isMissed={false} />
        ))}

        {days.map((day) => {
          const entry = getEntryForDate(day);
          const dateStr = format(day, "yyyy-MM-dd");
          const isMissed = !entry && missedDays.has(dateStr);
          const mood = entry?.mood;
          
          const renderMoodIcon = () => {
            if (!mood) return null;
            const Icon = moodConfig[mood as keyof typeof moodConfig]?.icon;
            return Icon ? <Icon size={16} /> : null;
          };

          return (
            <DayCell
              key={day.toISOString()}
              $isToday={isToday(day)}
              $hasEntry={!!entry}
              $isEmpty={false}
              $isMissed={isMissed}
              title={isMissed ? "Dia sem registro" : entry ? `Humor: ${moodConfig[mood as keyof typeof moodConfig]?.label}` : ""}
            >
              <DayNumber $isToday={isToday(day)}>{format(day, "d")}</DayNumber>
              {mood && (
                <MoodIcon style={{ color: moodConfig[mood as keyof typeof moodConfig]?.color }}>
                  {renderMoodIcon()}
                </MoodIcon>
              )}
              {isMissed && (
                <div style={{
                  position: "absolute",
                  bottom: 2,
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: theme.isDark ? "#f87171" : "#ef4444"
                }} />
              )}
            </DayCell>
          );
        })}
      </CalendarGrid>

      <LegendContainer>
        <LegendItem>
          <LegendDot $color={theme.colors.primary} />
          <span>Hoje</span>
        </LegendItem>
        <LegendItem>
          <LegendDot $color="#ef4444" />
          <span>Dia sem registro</span>
        </LegendItem>
        {Object.entries(moodConfig).map(([key, config]) => (
          <LegendItem key={key}>
            <MoodDot $color={config.color}>
              {(() => {
                const Icon = config.icon;
                return Icon ? <Icon size={10} /> : null;
              })()}
            </MoodDot>
            <MoodLabel>{config.label}</MoodLabel>
          </LegendItem>
        ))}
      </LegendContainer>
    </Container>
  );
};
