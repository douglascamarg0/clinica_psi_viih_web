import api from '../api';
import { ResultDTO } from '../auth/auth.service';

export interface Consultation {
    id: number;
    patientId: number;
    psychologistId: number;
    scheduledAt: string;
    meetLink: string | null;
    status: string;
    createdAt: string;
    updatedAt: string;
}

export interface CreateConsultationDto {
    patientId: number;
    psychologistId?: number;
    scheduledAt: string;
}

const consultationsService = {
    /**
     * Cria uma nova consulta
     */
    create: async (data: CreateConsultationDto): Promise<ResultDTO<Consultation>> => {
        const response = await api.post<ResultDTO<Consultation>>('/consultations', data);
        return response.data;
    },

    /**
     * Lista todas as consultas do psicólogo logado
     */
    findAll: async (): Promise<ResultDTO<Consultation[]>> => {
        const response = await api.get<ResultDTO<Consultation[]>>('/consultations');
        return response.data;
    },

    /**
     * Obtém o link do Google Meet para uma consulta
     */
    getMeetLink: async (consultationId: number): Promise<ResultDTO<{ meetLink: string }>> => {
        const response = await api.get<ResultDTO<{ meetLink: string }>>(`/consultations/${consultationId}/meet-link`);
        return response.data;
    },
};

export default consultationsService;

