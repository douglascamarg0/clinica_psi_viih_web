import api from '../api';
import { ResultDTO } from '../auth/auth.service';

export interface Consultation {
    id: number;
    patientId: number;
    psychologistId: number;
    scheduledAt: string;
    meetLink: string | null;
    status: string;
    canceledAt?: string | null;
    cancellationReason?: string | null;
    feedBack?: string | null;
    isChatEnabled: boolean;
    createdAt: string;
    updatedAt: string;
    patient?: {
        id: number;
        name: string;
        email: string;
    };
    psychologist?: {
        id: number;
        name: string;
        email: string;
    };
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
     * Lista todas as consultas de um paciente específico
     */
    findByPatient: async (patientId: number): Promise<ResultDTO<Consultation[]>> => {
        const response = await api.get<ResultDTO<Consultation[]>>(`/consultations/patient/${patientId}`);
        return response.data;
    },

    /**
     * Obtém uma consulta específica
     */
    findOne: async (id: number): Promise<ResultDTO<Consultation>> => {
        const response = await api.get<ResultDTO<Consultation>>(`/consultations/${id}`);
        return response.data;
    },

    /**
     * Obtém o link do Google Meet para uma consulta
     */
    getMeetLink: async (consultationId: number): Promise<ResultDTO<{ meetLink: string }>> => {
        const response = await api.get<ResultDTO<{ meetLink: string }>>(`/consultations/${consultationId}/meet-link`);
        return response.data;
    },

    /**
     * Cancela uma consulta
     */
    cancel: async (id: number, reason: string): Promise<ResultDTO<Consultation>> => {
        const response = await api.patch<ResultDTO<Consultation>>(`/consultations/${id}/cancel`, { reason });
        return response.data;
    },

    /**
     * Finaliza uma consulta
     */
    finalize: async (id: number): Promise<ResultDTO<Consultation>> => {
        const response = await api.patch<ResultDTO<Consultation>>(`/consultations/${id}/finalize`);
        return response.data;
    },

    /**
     * Reagenda uma consulta
     */
    reschedule: async (id: number, newScheduledAt: string, reason: string): Promise<ResultDTO<Consultation>> => {
        const response = await api.patch<ResultDTO<Consultation>>(`/consultations/${id}/reschedule`, { newScheduledAt, reason });
        return response.data;
    },

    /**
     * Salva o feedback de uma consulta
     */
    saveFeedback: async (id: number, feedback: string): Promise<ResultDTO<Consultation>> => {
        const response = await api.patch<ResultDTO<Consultation>>(`/consultations/${id}/feedback`, { feedback });
        return response.data;
    },

    /**
     * Habilita/Desabilita o chat de uma consulta
     */
    toggleChat: async (id: number, isChatEnabled: boolean): Promise<ResultDTO<Consultation>> => {
        const response = await api.patch<ResultDTO<Consultation>>(`/consultations/${id}/toggle-chat`, { isChatEnabled });
        return response.data;
    },
};

export default consultationsService;


