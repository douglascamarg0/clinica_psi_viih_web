
import api from "../api";

export interface ProtocolItem {
    id: number;
    description: string;
    order: number;
    isMandatory: boolean;
}

export interface ProtocolStage {
    id: number;
    name: string;
    order: number;
    items: ProtocolItem[];
}

export interface Protocol {
    id: number;
    name: string;
    description: string;
    approach: string;
    stages: ProtocolStage[];
    createdAt: string;
}

class ProtocolsService {
    async findAll(): Promise<Protocol[]> {
        const response = await api.get('/protocols');
        return response.data.data;
    }

    async findOne(id: number): Promise<Protocol> {
        const response = await api.get(`/protocols/${id}`);
        return response.data.data;
    }

    async create(data: Partial<Protocol>): Promise<Protocol> {
        const response = await api.post('/protocols', data);
        return response.data.data;
    }

    async seed(): Promise<void> {
        await api.post('/protocols/seed');
    }
}

export default new ProtocolsService();
