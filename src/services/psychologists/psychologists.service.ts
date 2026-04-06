import api from '../api';
import { ResultDTO } from '../auth/auth.service';

export interface PsychologistSettings {
    id: number;
    idUser: number;
    facebookUrl: string;
    instagramUrl: string;
    linkedinUrl: string;
    googleCalendarUrl: string;
    whatsappNumber: string;
    cel: string;
    tel: string;
    whatsapp: string;
    cep: string;
    endereco: string;
    numResidencia: string;
    cidade: string;
    estado: string;
    googleRefreshToken?: string;
    isAway?: boolean;
    awayMessage?: string;
}

const psychologistsService = {
    getSettings: async (): Promise<ResultDTO<PsychologistSettings>> => {
        const response = await api.get<ResultDTO<PsychologistSettings>>('/psychologists/settings');
        return response.data;
    },

    updateSettings: async (settings: Partial<PsychologistSettings>): Promise<ResultDTO<PsychologistSettings>> => {
        const response = await api.put<ResultDTO<PsychologistSettings>>('/psychologists/settings', settings);
        return response.data;
    },

    getGoogleAuthUrl: async (): Promise<ResultDTO<{ url: string }>> => {
        const response = await api.get<ResultDTO<{ url: string }>>('/psychologists/google/auth-url');
        return response.data;
    },
};

export default psychologistsService;
