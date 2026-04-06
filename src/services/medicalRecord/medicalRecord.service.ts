import api from "../api";

export interface MedicalRecord {
    id: number;
    patientId: number;
    psychologistId: number;
    consultationId?: number;
    date: string;
    subjective: string;
    objective: string;
    assessment: string;
    plan: string;
    protocolId?: number;
    checklistItems?: { protocolItemId: number; isChecked: boolean }[];
    createdAt: string;
    updatedAt: string;
}

export interface PrivateNote {
    id: number;
    patientId: number;
    psychologistId: number;
    content: string;
    createdAt: string;
    updatedAt: string;
}

class MedicalRecordService {
    async createRecord(data: Partial<MedicalRecord>) {
        try {
            const response = await api.post("/medical-records", data);
            return { status: true, data: response.data };
        } catch (error: any) {
            return { status: false, message: error.response?.data?.message || "Erro ao criar prontuário" };
        }
    }

    async getRecordsByPatient(patientId: number) {
        try {
            const response = await api.get(`/medical-records/patient/${patientId}`);
            return { status: true, data: response.data };
        } catch (error: any) {
            return { status: false, message: error.response?.data?.message || "Erro ao buscar prontuários" };
        }
    }

    async createPrivateNote(data: Partial<PrivateNote>) {
        try {
            const response = await api.post("/medical-records/notes", data);
            return { status: true, data: response.data };
        } catch (error: any) {
            return { status: false, message: error.response?.data?.message || "Erro ao criar anotação" };
        }
    }

    async getPrivateNotesByPatient(patientId: number) {
        try {
            const response = await api.get(`/medical-records/notes/patient/${patientId}`);
            return { status: true, data: response.data };
        } catch (error: any) {
            return { status: false, message: error.response?.data?.message || "Erro ao buscar anotações" };
        }
    }
}

const medicalRecordService = new MedicalRecordService();
export default medicalRecordService;
