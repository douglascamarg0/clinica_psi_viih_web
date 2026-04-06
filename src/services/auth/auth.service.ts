import api from '../api';

// Interface para o DTO de login
export interface LoginDto {
    email: string;
    password: string;
}

// Interface para o DTO de registro
export interface RegisterDto {
    name: string;
    email: string;
    password: string;
}

// Interface para a resposta da API (ResultDTO)
export interface ResultDTO<T = any> {
    status: boolean;
    message: string;
    data?: T;
}

// Interface para os dados do paciente
export interface PatientData {
    id: number;
    idUser: number;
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
    isUnderMedication: boolean;
    medicationDetails?: string;
    therapyHistory?: string;
    mainComplaint?: string;
    createdAt: string;
    updatedAt: string;
}

// Interface para os dados do usuário
export interface User {
    id: number;
    name: string;
    email: string;
    role?: 'pacient' | 'psicologa' | 'admin';
    roles?: ('pacient' | 'psicologa' | 'admin')[];
    isActive: boolean;
    password_access_step?: string | null;
    createdAt: string;
    updatedAt: string;
    patient?: PatientData;
    // LGPD
    consentGiven?: boolean;
    consentDate?: string;
    consentIp?: string;
    consentVersion?: string;
}

// Interface para a resposta de login
export interface LoginResponse {
    access_token: string;
    refresh_token: string;
    user: User;
}

// Expanding User interface for typescript
export interface UserUpdateConsent {
    consentGiven: boolean;
    consentVersion: string;
}

// Serviço de autenticação
const authService = {
    /**
     * Realiza o login do usuário
     * @param loginDto - Dados de login (email e password)
     * @returns Promise com o resultado do login
     */
    login: async (loginDto: LoginDto): Promise<ResultDTO<LoginResponse>> => {
        console.log('🔐 [auth.service] Iniciando login:', { email: loginDto.email });
        console.log('🌐 [auth.service] URL da API:', api.defaults.baseURL);
        console.log('📤 [auth.service] Enviando requisição para:', `${api.defaults.baseURL}/auth/login`);

        try {
            const response = await api.post<ResultDTO<LoginResponse>>('/auth/login', loginDto);
            console.log('✅ [auth.service] Resposta da API recebida');
            console.log('📦 [auth.service] Status:', response.status);
            console.log('📦 [auth.service] Data:', JSON.stringify(response.data, null, 2));

            // Se o login for bem-sucedido, salva o token e o usuário no localStorage
            if (response.data.status && response.data.data) {
                console.log('💾 [auth.service] Salvando tokens e usuário no localStorage');
                localStorage.setItem('auth_token', response.data.data.access_token);
                localStorage.setItem('auth_refresh_token', response.data.data.refresh_token);
                localStorage.setItem('auth_user', JSON.stringify(response.data.data.user));
            } else {
                console.warn('⚠️ [auth.service] Login falhou:', response.data.message);
                console.warn('⚠️ [auth.service] Status da resposta:', response.data.status);
                console.warn('⚠️ [auth.service] Data da resposta:', response.data.data);
            }

            return response.data;
        } catch (error: any) {
            console.error('❌ [auth.service] Erro no login:', error);
            console.error('❌ [auth.service] Tipo do erro:', error.constructor.name);
            console.error('❌ [auth.service] Mensagem do erro:', error.message);
            console.error('❌ [auth.service] Stack do erro:', error.stack);
            console.error('❌ [auth.service] Resposta HTTP:', {
                status: error.response?.status,
                statusText: error.response?.statusText,
                data: error.response?.data,
                headers: error.response?.headers,
            });
            console.error('❌ [auth.service] Request config:', {
                url: error.config?.url,
                method: error.config?.method,
                baseURL: error.config?.baseURL,
                data: error.config?.data,
            });
            throw error;
        }
    },

    /**
     * Realiza o registro de um novo usuário
     * @param registerDto - Dados de registro (name, email, password)
     * @returns Promise com o resultado do registro
     */
    register: async (registerDto: RegisterDto): Promise<ResultDTO<LoginResponse>> => {
        const response = await api.post<ResultDTO<LoginResponse>>('/auth/register', registerDto);

        // Se o registro for bem-sucedido, salva o token e o usuário no localStorage
        if (response.data.status && response.data.data) {
            localStorage.setItem('auth_token', response.data.data.access_token);
            localStorage.setItem('auth_refresh_token', response.data.data.refresh_token);
            localStorage.setItem('auth_user', JSON.stringify(response.data.data.user));
        }

        return response.data;
    },

    /**
     * Renova os tokens usando o refresh token
     * @param refreshToken - Refresh token atual
     * @returns Promise com os novos tokens
     */
    refreshToken: async (refreshToken: string): Promise<ResultDTO<LoginResponse>> => {
        const response = await api.post<ResultDTO<LoginResponse>>('/auth/refresh', { refreshToken });

        // Se o refresh for bem-sucedido, atualiza os tokens no localStorage
        if (response.data.status && response.data.data) {
            localStorage.setItem('auth_token', response.data.data.access_token);
            localStorage.setItem('auth_refresh_token', response.data.data.refresh_token);
            localStorage.setItem('auth_user', JSON.stringify(response.data.data.user));
        }

        return response.data;
    },

    /**
     * Realiza o logout do usuário
     * Remove o token e os dados do usuário do localStorage
     */
    logout: (): void => {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_refresh_token');
        localStorage.removeItem('auth_user');
        window.location.href = '/login';
    },

    /**
     * Verifica se o usuário está autenticado
     * @returns true se houver um token válido no localStorage
     */
    isAuthenticated: (): boolean => {
        return !!localStorage.getItem('auth_token');
    },

    /**
     * Obtém os dados do usuário logado do localStorage
     * @returns Dados do usuário ou null se não estiver logado
     */
    getCurrentUser: (): User | null => {
        const userData = localStorage.getItem('auth_user');
        return userData ? JSON.parse(userData) : null;
    },

    /**
     * Valida a senha secundária (Access Step)
     * @param password - Senha secundária
     */
    validateAccessStep: async (password: string): Promise<ResultDTO> => {
        const response = await api.post<ResultDTO>('/users/validate-access-step', { password });
        return response.data;
    },
};

export default authService;
