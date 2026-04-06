import api from '../api';
import { ResultDTO } from '../auth/auth.service';

export interface PatientSettings {
    id: number;
    idUser: number;
    cel: string;
    tel: string;
    whatsapp: string;
    cep: string;
    endereco: string;
    numResidencia: string;
    cidade: string;
    estado: string;
    googleAccessToken?: string;
    googleRefreshToken?: string;
    sessionPrice?: number;
    gender?: string;
    observations?: string;
    birthDate?: string;
    occupation?: string;
    maritalStatus?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
    isUnderMedication?: boolean;
    medicationDetails?: string;
    therapyHistory?: string;
    mainComplaint?: string;
}

const patientsService = {
    getSettings: async (userId: number): Promise<ResultDTO<PatientSettings>> => {
        const response = await api.get<ResultDTO<PatientSettings>>(`/patients/${userId}`);
        return response.data;
    },

    findByUserId: async (userId: number): Promise<ResultDTO<PatientSettings>> => {
        const response = await api.get<ResultDTO<PatientSettings>>(`/patients/${userId}`);
        return response.data;
    },

    updateSettings: async (userId: number, settings: Partial<PatientSettings>): Promise<ResultDTO<PatientSettings>> => {
        const response = await api.put<ResultDTO<PatientSettings>>(`/patients/${userId}`, settings);
        return response.data;
    },

    getGoogleAuthUrl: async (): Promise<ResultDTO<{ url: string }>> => {
        const response = await api.get<ResultDTO<{ url: string }>>('/patients/google/auth-url');
        return response.data;
    },
};

export default patientsService;
