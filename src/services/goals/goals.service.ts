import api from '../../services/api';

export interface Goal {
    id: number;
    title: string;
    description: string;
    status: 'In Progress' | 'Completed' | 'Paused';
    progress: number;
    createdAt: string;
}

class GoalsService {
    async getMyGoals(patientId: number) {
        const response = await api.get(`/goals/patient/${patientId}`);
        return response.data.data;
    }
}

export default new GoalsService();
