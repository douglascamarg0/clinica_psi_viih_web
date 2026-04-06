import api from '../api';

export interface Assessment {
    id: number;
    title: string;
    code: string;
    description: string;
    questions: any[];
    psychologistId?: number;
}

export interface AssessmentResponse {
    id: number;
    patientId: number;
    assessmentId: number;
    answers: any;
    totalScore: number;
    severity: string;
    completedAt: string;
    assessment?: Assessment;
}

export interface AssessmentVinculation {
    id: number;
    patientId: number;
    assessmentId: number;
    psychologistId: number;
    status: 'pending' | 'completed' | 'expired';
    dueDate?: string;
    createdAt: string;
    assessment?: Assessment;
}

export interface CreateAssessmentDto {
    title: string;
    code: string;
    description?: string;
    questions: Array<{
        id: number;
        text: string;
        options?: string[];
        type: string;
    }>;
}

const assessmentsService = {
    getAll: async (): Promise<Assessment[]> => {
        const response = await api.get('/assessments');
        return response.data.data;
    },

    getMy: async (): Promise<Assessment[]> => {
        const response = await api.get('/assessments/my');
        return response.data.data;
    },

    getById: async (id: number): Promise<Assessment> => {
        const response = await api.get(`/assessments/${id}`);
        return response.data.data;
    },

    create: async (data: CreateAssessmentDto): Promise<Assessment> => {
        const response = await api.post('/assessments', data);
        return response.data.data;
    },

    update: async (id: number, data: Partial<CreateAssessmentDto>): Promise<Assessment> => {
        const response = await api.put(`/assessments/${id}`, data);
        return response.data.data;
    },

    delete: async (id: number): Promise<void> => {
        await api.delete(`/assessments/${id}`);
    },

    submit: async (id: number, answers: any): Promise<AssessmentResponse> => {
        const response = await api.post(`/assessments/${id}/submit`, { answers });
        return response.data.data;
    },

    getPatientHistory: async (patientId: number): Promise<AssessmentResponse[]> => {
        const response = await api.get(`/assessments/history/patient/${patientId}`);
        return response.data.data;
    },

    vinculate: async (patientId: number, assessmentId: number, dueDate?: string): Promise<AssessmentVinculation> => {
        const response = await api.post('/assessments/vinculation', { 
            patientId, 
            assessmentId,
            dueDate
        });
        return response.data.data;
    },

    getPatientVinculations: async (patientId: number): Promise<AssessmentVinculation[]> => {
        const response = await api.get(`/assessments/vinculation/patient/${patientId}`);
        return response.data.data;
    },

    getPendingVinculations: async (): Promise<AssessmentVinculation[]> => {
        const response = await api.get('/assessments/vinculation/pending');
        return response.data.data;
    },

    getMyVinculations: async (): Promise<AssessmentVinculation[]> => {
        const response = await api.get('/assessments/vinculation/my');
        return response.data.data;
    },

    getMyVinculationByAssessment: async (assessmentId: number): Promise<AssessmentVinculation | null> => {
        const response = await api.get(`/assessments/vinculation/my/${assessmentId}`);
        return response.data.data;
    },

    submitVinculation: async (vinculationId: number, answers: any): Promise<AssessmentResponse> => {
        const response = await api.post(`/assessments/vinculation/${vinculationId}/submit`, { answers });
        return response.data.data;
    },

    updateVinculationStatus: async (id: number, status: string): Promise<AssessmentVinculation> => {
        const response = await api.put(`/assessments/vinculation/${id}/status`, { status });
        return response.data.data;
    },
};

export default assessmentsService;
