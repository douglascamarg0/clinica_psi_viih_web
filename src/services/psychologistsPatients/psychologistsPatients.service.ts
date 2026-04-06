import api from "../api";
import { ResultDTO } from "../../types/dtos";

export interface CreatePsychologistPatientDto {
    psychologistId: number;
    patientId: number;
}

export interface PsychologistPatient {
    id: number;
    psychologist: {
        id: number;
        name: string;
        email: string;
    };
    patient: {
        id: number;
        name: string;
        email: string;
    };
}

const psychologistsPatientsService = {
    create: async (
        dto: CreatePsychologistPatientDto
    ): Promise<ResultDTO<PsychologistPatient>> => {
        const response = await api.post<ResultDTO<PsychologistPatient>>(
            "/psychologists-patients",
            dto
        );
        return response.data;
    },

    findAll: async (): Promise<ResultDTO<PsychologistPatient[]>> => {
        const response = await api.get<ResultDTO<PsychologistPatient[]>>(
            "/psychologists-patients"
        );
        return response.data;
    },

    findByPsychologist: async (
        id: number
    ): Promise<ResultDTO<PsychologistPatient[]>> => {
        const response = await api.get<ResultDTO<PsychologistPatient[]>>(
            `/psychologists-patients/psychologist/${id}`
        );
        return response.data;
    },

    findByPatient: async (
        id: number
    ): Promise<ResultDTO<PsychologistPatient[]>> => {
        const response = await api.get<ResultDTO<PsychologistPatient[]>>(
            `/psychologists-patients/patient/${id}`
        );
        return response.data;
    },

replaceLink: async (
        dto: CreatePsychologistPatientDto,
        existingLinkId: number
    ): Promise<ResultDTO<PsychologistPatient>> => {
        const response = await api.post<ResultDTO<PsychologistPatient>>(
            "/psychologists-patients/replace",
            { dto, existingLinkId }
        );
        return response.data;
    },

    remove: async (id: number): Promise<ResultDTO<void>> => {
        const response = await api.delete<ResultDTO<void>>(
            `/psychologists-patients/${id}`
        );
        return response.data;
    },
};

export default psychologistsPatientsService;
