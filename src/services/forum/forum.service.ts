import api from '../api';
import { ResultDTO } from '../../types/dtos';

export interface ForumTheme {
    id: number;
    title: string;
    description?: string;
    totalQuestions?: number;
    totalAnswered?: number;
    isActive?: boolean;
}

export interface ForumQuestion {
    id: number;
    title: string;
    content: string;
    isAnonymous: boolean;
    themeId: number;
    userId: number;
    createdAt: string;
    theme?: ForumTheme;
    answers?: ForumAnswer[];
    user?: { name: string };
    isApproved?: boolean;
}

export interface ForumAnswer {
    id: number;
    content: string;
    questionId: number;
    userId: number;
    createdAt: string;
    likes?: number;
    user?: { name: string; role?: string }; // role needed for badges
}

export interface CreateQuestionDto {
    title: string;
    content: string;
    themeId: number;
    isAnonymous?: boolean;
}

export interface CreateAnswerDto {
    content: string;
    questionId: number;
}

export interface CreateForumThemeDto {
    title: string;
    description?: string;
}

class ForumService {
    async getThemes(): Promise<ResultDTO<ForumTheme[]>> {
        const response = await api.get('/forum/themes');
        return response.data;
    }

    async createTheme(data: CreateForumThemeDto): Promise<ResultDTO<ForumTheme>> {
        const response = await api.post('/forum/themes', data);
        return response.data;
    }

    async updateTheme(id: number, data: any): Promise<ResultDTO<ForumTheme>> {
        const response = await api.post(`/forum/themes/${id}`, data);
        return response.data;
    }

    async deleteTheme(id: number): Promise<ResultDTO<void>> {
        const response = await api.post(`/forum/themes/${id}/delete`);
        return response.data;
    }

    async getQuestions(isAdmin = false): Promise<ResultDTO<ForumQuestion[]>> {
        const url = isAdmin ? '/forum/questions?admin=true' : '/forum/questions';
        const response = await api.get(url);
        return response.data;
    }

    async getQuestionsByTheme(themeId: number): Promise<ResultDTO<ForumQuestion[]>> {
        const response = await api.get(`/forum/questions/theme/${themeId}`);
        return response.data;
    }

    async createQuestion(data: CreateQuestionDto): Promise<ResultDTO<ForumQuestion>> {
        const response = await api.post('/forum/questions', data);
        return response.data;
    }

    async approveQuestion(id: number): Promise<ResultDTO<ForumQuestion>> {
        const response = await api.post(`/forum/questions/${id}/approve`);
        return response.data;
    }

    async createAnswer(data: CreateAnswerDto): Promise<ResultDTO<ForumAnswer>> {
        const response = await api.post('/forum/answers', data);
        return response.data;
    }

    async likeAnswer(id: number): Promise<ResultDTO<ForumAnswer>> {
        const response = await api.post(`/forum/answers/${id}/like`);
        return response.data;
    }
}

const forumService = new ForumService();
export default forumService;
