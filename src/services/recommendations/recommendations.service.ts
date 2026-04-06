import api from "../api";
import { ResultDTO } from "../../types/dtos";

export enum UrlType {
    VIDEO = "video",
    DOC = "doc",
    PDF = "pdf",
    AUDIO = "audio",
    BOOK = "book",
    OTHERS = "others"
}

export interface Recommendation {
    id: number;
    idConsultation: number;
    urlType: UrlType;
    urlLink: string;
    title?: string;
    description?: string;
    createdAt: string;
}

export interface CreateRecommendationDto {
    idConsultation: number;
    urlType: UrlType;
    urlLink: string;
    title?: string;
    description?: string;
}

const recommendationsService = {
    create: async (dto: CreateRecommendationDto): Promise<ResultDTO<Recommendation>> => {
        const response = await api.post<ResultDTO<Recommendation>>("/recommendations-feedback", dto);
        return response.data;
    },

    createMultiple: async (
        idConsultation: number,
        recommendations: Array<{ urlType: UrlType; urlLink: string; title?: string; description?: string }>
    ): Promise<ResultDTO<Recommendation[]>> => {
        const response = await api.post<ResultDTO<Recommendation[]>>(
            "/recommendations-feedback/multiple",
            { idConsultation, recommendations }
        );
        return response.data;
    },

    findByConsultation: async (consultationId: number): Promise<ResultDTO<Recommendation[]>> => {
        const response = await api.get<ResultDTO<Recommendation[]>>(
            `/recommendations-feedback/consultation/${consultationId}`
        );
        return response.data;
    },

    findByPatient: async (patientId: number): Promise<ResultDTO<Recommendation[]>> => {
        const response = await api.get<ResultDTO<Recommendation[]>>(
            `/recommendations-feedback/patient/${patientId}`
        );
        return response.data;
    },

    remove: async (id: number): Promise<ResultDTO<void>> => {
        const response = await api.delete<ResultDTO<void>>(`/recommendations-feedback/${id}`);
        return response.data;
    },
};

export default recommendationsService;
