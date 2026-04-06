import api from '../api';
import { ResultDTO } from '../auth/auth.service';

export interface EvolutionTemplate {
    id: number;
    title: string;
    subjective?: string;
    objective?: string;
    assessment?: string;
    plan?: string;
    psychologistId: number;
    isGlobal: boolean;
    createdAt: string;
    updatedAt: string;
}

const evolutionTemplatesService = {
    findAll: async (): Promise<EvolutionTemplate[]> => {
        const response = await api.get<EvolutionTemplate[]>('/evolution-templates');
        return response.data;
    },

    findOne: async (id: number): Promise<EvolutionTemplate> => {
        const response = await api.get<EvolutionTemplate>(`/evolution-templates/${id}`);
        return response.data;
    },

    create: async (data: Partial<EvolutionTemplate>): Promise<EvolutionTemplate> => {
        const response = await api.post<EvolutionTemplate>('/evolution-templates', data);
        return response.data;
    },

    update: async (id: number, data: Partial<EvolutionTemplate>): Promise<EvolutionTemplate> => {
        const response = await api.patch<EvolutionTemplate>(`/evolution-templates/${id}`, data);
        return response.data;
    },

    remove: async (id: number): Promise<void> => {
        await api.delete(`/evolution-templates/${id}`);
    }
};

export default evolutionTemplatesService;
