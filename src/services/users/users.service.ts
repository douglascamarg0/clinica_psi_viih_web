import api from '../api';
import { ResultDTO, User } from '../auth/auth.service';


// Interface para criar usuário
export interface CreateUserDto {
    name: string;
    email: string;
    password: string;
    role?: 'pacient' | 'psicologa' | 'admin';
    roles?: ('pacient' | 'psicologa' | 'admin')[];
    psychologistId?: number;
    // Dados do paciente
    cel?: string;
    tel?: string;
    whatsapp?: string;
    cep?: string;
    endereco?: string;
    numResidencia?: string;
    cidade?: string;
    estado?: string;
    birthDate?: string;
    occupation?: string;
    maritalStatus?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
    isUnderMedication?: boolean;
    medicationDetails?: string;
    therapyHistory?: string;
    mainComplaint?: string;
    sessionPrice?: number;
    gender?: string;
    observations?: string;
}

// Interface para atualizar usuário
export interface UpdateUserDto {
    name?: string;
    email?: string;
    password?: string;
    password_access_step?: string;
    role?: 'pacient' | 'psicologa' | 'admin';
    roles?: ('pacient' | 'psicologa' | 'admin')[];
    isActive?: boolean;
}

// Serviço de usuários
const usersService = {
    /**
     * Busca todos os usuários (requer autenticação)
     * @returns Promise com a lista de usuários
     */
    findAll: async (): Promise<ResultDTO<User[]>> => {
        const response = await api.get<ResultDTO<User[]>>('/users');
        return response.data;
    },

    /**
     * Busca um usuário por ID (requer autenticação)
     * @param id - ID do usuário
     * @returns Promise com os dados do usuário
     */
    findOne: async (id: number): Promise<ResultDTO<User>> => {
        const response = await api.get<ResultDTO<User>>(`/users/${id}`);
        return response.data;
    },

    /**
     * Cria um novo usuário
     * @param createUserDto - Dados do novo usuário
     * @returns Promise com o resultado da criação
     */
    create: async (createUserDto: CreateUserDto): Promise<ResultDTO<User>> => {
        const response = await api.post<ResultDTO<User>>('/users', createUserDto);
        return response.data;
    },

    /**
     * Atualiza um usuário existente (requer autenticação)
     * @param id - ID do usuário
     * @param updateUserDto - Dados a serem atualizados
     * @returns Promise com o resultado da atualização
     */
    update: async (id: number, updateUserDto: UpdateUserDto): Promise<ResultDTO<User>> => {
        const response = await api.put<ResultDTO<User>>(`/users/${id}`, updateUserDto);
        return response.data;
    },

    /**
     * Busca usuários por role (requer autenticação)
     * @param role - Role dos usuários ('pacient' ou 'psicologa')
     * @returns Promise com a lista de usuários
     */
    findByRole: async (role: string): Promise<ResultDTO<User[]>> => {
        const response = await api.get<ResultDTO<User[]>>(`/users/role/${role}`);
        return response.data;
    },

    /**
     * Busca pacientes vinculados a um psicólogo
     * @param psychologistId - ID do psicólogo
     * @returns Promise com a lista de usuários (pacientes)
     */
    getPatientsByPsychologist: async (psychologistId: number): Promise<ResultDTO<User[]>> => {
        const response = await api.get<ResultDTO<any[]>>(`/psychologists-patients/psychologist/${psychologistId}`);

        // Mapeia a resposta para retornar apenas os usuários (pacientes)
        if (response.data.status && Array.isArray(response.data.data)) {
            const patients = response.data.data.map((item: any) => item.patient);
            return { ...response.data, data: patients };
        }

        return { status: false, message: 'Erro ao buscar pacientes', data: [] };
    },

    /**
     * Exclui um usuário (requer autenticação)
     * @param id - ID do usuário
     * @returns Promise com o resultado da exclusão
     */
    delete: async (id: number): Promise<ResultDTO<void>> => {
        const response = await api.delete<ResultDTO<void>>(`/users/${id}`);
        return response.data;
    },
};

export default usersService;
