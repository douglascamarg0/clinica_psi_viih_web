import { PatientSettings } from "../../../../services/patients/patients.service";
import { Consultation } from "../../../../services/consultations/consultations.service";
import { DiaryEntry } from "../../../../services/diary/diary.service";
import { Goal } from "../../../../services/goals/goals.service";
import { User } from "../../../../services/auth/auth.service";

export interface ClinicalMapData {
  patient: User;
  patientSettings: PatientSettings | null;
  consultations: Consultation[];
  diaryEntries: DiaryEntry[];
  goals: Goal[];
}

export interface RiskAnalysis {
  level: "low" | "medium" | "high";
  factors: string[];
  lastUpdated: string;
}

export interface ClinicalStats {
  totalConsultations: number;
  completedConsultations: number;
  missedConsultations: number;
  averageMood: number;
  moodTrend: "improving" | "stable" | "declining";
  goalsProgress: number;
  daysInTreatment: number;
}
