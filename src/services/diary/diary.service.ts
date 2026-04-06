import api from "../api";
import { ResultDTO } from "../../types/dtos";

export enum MoodType {
    EXCELLENT = "excellent",
    GOOD = "good",
    OKAY = "okay",
    BAD = "bad",
    AWFUL = "awful",
}

export interface DiaryEntry {
    id: number;
    date: string;
    mood: MoodType;
    note?: string;
    patientId: number;
    createdAt: string;
    riskLevel?: 'none' | 'low' | 'medium' | 'high';
    riskFlags?: string;
}

export interface CreateDiaryEntryDto {
    date: string;
    mood: MoodType;
    note?: string;
    patientId: number;
}

const diaryService = {
    create: async (data: CreateDiaryEntryDto): Promise<ResultDTO<DiaryEntry>> => {
        try {
            const response = await api.post<ResultDTO<DiaryEntry>>("/diary", data);
            return response.data;
        } catch (error: any) {
            return {
                status: false,
                message: error.response?.data?.message || "Erro ao salvar diário.",
            };
        }
    },

    findByPatient: async (patientId: number): Promise<ResultDTO<DiaryEntry[]>> => {
        try {
            const response = await api.get<ResultDTO<DiaryEntry[]>>(`/diary/patient/${patientId}`);
            return response.data;
        } catch (error: any) {
            return {
                status: false,
                message: error.response?.data?.message || "Erro ao buscar diário.",
            };
        }
    },
};

export default diaryService;
