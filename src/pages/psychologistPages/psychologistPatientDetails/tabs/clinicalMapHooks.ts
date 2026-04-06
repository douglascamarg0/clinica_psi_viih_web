import { useState, useEffect } from "react";
import usersService from "../../../../services/users/users.service";
import patientsService from "../../../../services/patients/patients.service";
import consultationsService from "../../../../services/consultations/consultations.service";
import diaryService from "../../../../services/diary/diary.service";
import goalsService from "../../../../services/goals/goals.service";
import { ClinicalMapData, RiskAnalysis, ClinicalStats } from "./clinicalMapTypes";
import { MoodType } from "../../../../services/diary/diary.service";

const moodValues: Record<MoodType, number> = {
  [MoodType.EXCELLENT]: 5,
  [MoodType.GOOD]: 4,
  [MoodType.OKAY]: 3,
  [MoodType.BAD]: 2,
  [MoodType.AWFUL]: 1,
};

export function useClinicalMapData(patientId: number) {
  const [data, setData] = useState<ClinicalMapData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);
        
        const [patientRes, patientSettingsRes, consultationsRes, diaryRes, goalsRes] = 
          await Promise.all([
            usersService.findOne(patientId),
            patientsService.getSettings(patientId),
            consultationsService.findByPatient(patientId),
            diaryService.findByPatient(patientId),
            goalsService.getMyGoals(patientId),
          ]);

        const patient = (patientRes as any)?.data || patientRes;
        const patientSettings = (patientSettingsRes as any)?.status 
          ? (patientSettingsRes as any)?.data 
          : null;
        const consultations = (consultationsRes as any)?.status 
          ? (consultationsRes as any)?.data || [] 
          : [];
        const diaryEntries = (diaryRes as any)?.status 
          ? (diaryRes as any)?.data || [] 
          : [];
        const goals = (goalsRes as any) || [];

        setData({
          patient,
          patientSettings,
          consultations,
          diaryEntries,
          goals,
        });
      } catch (err) {
        console.error("Error fetching clinical map data:", err);
        setError("Erro ao carregar dados clínicos");
      } finally {
        setLoading(false);
      }
    };

    if (patientId) {
      fetchAllData();
    }
  }, [patientId]);

  return { data, loading, error };
}

export function calculateRiskAnalysis(diaryEntries: any[]): RiskAnalysis {
  if (!diaryEntries || diaryEntries.length === 0) {
    return {
      level: "low",
      factors: ["Nenhum dado de humor disponível"],
      lastUpdated: new Date().toISOString(),
    };
  }

  const factors: string[] = [];
  let riskScore = 0;

  const recentEntries = diaryEntries.slice(-7);
  const moodValues2: Record<string, number> = {
    excellent: 5,
    good: 4,
    okay: 3,
    bad: 2,
    awful: 1,
  };

  const recentMoods = recentEntries.map(e => moodValues2[e.mood] || 3);
  const avgMood = recentMoods.reduce((a, b) => a + b, 0) / recentMoods.length;

  if (avgMood <= 2) {
    riskScore += 3;
    factors.push("Humor muito baixo nos últimos dias");
  } else if (avgMood <= 3) {
    riskScore += 1;
    factors.push("Humor abaixo do esperado");
  }

  const highRiskEntries = diaryEntries.filter(e => e.riskLevel === "high" || e.riskLevel === "medium");
  if (highRiskEntries.length > 0) {
    riskScore += 2;
    factors.push(`${highRiskEntries.length} entradas com risco detectado`);
  }

  const hasRiskFlags = diaryEntries.some(e => e.riskFlags && e.riskFlags.length > 0);
  if (hasRiskFlags) {
    riskScore += 2;
    factors.push("Sinais de risco identificados no diário");
  }

  const badMoods = diaryEntries.filter(e => 
    e.mood === MoodType.BAD || e.mood === MoodType.AWFUL
  ).length;
  const totalEntries = diaryEntries.length;
  if (totalEntries > 5 && badMoods / totalEntries > 0.5) {
    riskScore += 1;
    factors.push("Predominância de humores negativos");
  }

  let level: "low" | "medium" | "high" = "low";
  if (riskScore >= 4) {
    level = "high";
  } else if (riskScore >= 2) {
    level = "medium";
  }

  const lastEntry = diaryEntries[diaryEntries.length - 1];

  return {
    level,
    factors: factors.length > 0 ? factors : ["Nenhum fator de risco identificado"],
    lastUpdated: lastEntry?.createdAt || new Date().toISOString(),
  };
}

export function calculateClinicalStats(data: ClinicalMapData): ClinicalStats {
  const { consultations, diaryEntries, goals, patient } = data;

  const completedConsultations = consultations.filter(
    c => c.status === "completed" || c.status === "finished"
  ).length;
  const missedConsultations = consultations.filter(
    c => c.status === "canceled" || c.status === "missed"
  ).length;

  let averageMood = 0;
  let moodTrend: "improving" | "stable" | "declining" = "stable";
  
  if (diaryEntries.length > 0) {
    const moodNums = diaryEntries.map(e => moodValues[e.mood] || 3);
    averageMood = moodNums.reduce((a, b) => a + b, 0) / moodNums.length;

    if (diaryEntries.length >= 7) {
      const recent = moodNums.slice(-7);
      const older = moodNums.slice(-14, -7);
      if (older.length > 0) {
        const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
        const olderAvg = older.reduce((a, b) => a + b, 0) / older.length;
        if (recentAvg > olderAvg + 0.5) {
          moodTrend = "improving";
        } else if (recentAvg < olderAvg - 0.5) {
          moodTrend = "declining";
        }
      }
    }
  }

  const goalsProgress = goals.length > 0
    ? goals.reduce((sum, g) => sum + (g.progress || 0), 0) / goals.length
    : 0;

  const createdAt = patient?.createdAt ? new Date(patient.createdAt) : new Date();
  const now = new Date();
  const daysInTreatment = Math.floor((now.getTime() - createdAt.getTime()) / (1000 * 60 * 60 * 24));

  return {
    totalConsultations: consultations.length,
    completedConsultations,
    missedConsultations,
    averageMood: Math.round(averageMood * 10) / 10,
    moodTrend,
    goalsProgress: Math.round(goalsProgress),
    daysInTreatment,
  };
}
