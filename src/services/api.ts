import axios from 'axios';

// Configuração base da API
const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000', // URL vinda do .env
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor para adicionar o token JWT em todas as requisições
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Variáveis para controle do refresh token
let isRefreshing = false;
let failedQueue: Array<{
    resolve: (value?: any) => void;
    reject: (reason?: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
    failedQueue.forEach((prom) => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });
    failedQueue = [];
};

// Interceptor para tratar respostas e fazer refresh automático
api.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        // Se receber 401 e ainda não tentou fazer refresh
        if (error.response?.status === 401 && !originalRequest._retry) {
            if (isRefreshing) {
                // Se já está fazendo refresh, adiciona à fila
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                })
                    .then((token) => {
                        originalRequest.headers.Authorization = `Bearer ${token}`;
                        return api(originalRequest);
                    })
                    .catch((err) => {
                        return Promise.reject(err);
                    });
            }

            originalRequest._retry = true;
            isRefreshing = true;

            const refreshToken = localStorage.getItem('auth_refresh_token');

            if (!refreshToken) {
                // Não tem refresh token, redireciona para login
                localStorage.removeItem('auth_token');
                localStorage.removeItem('auth_user');
                window.location.href = '/login';
                return Promise.reject(error);
            }

            try {
                // Tenta renovar os tokens
                const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
                const response = await axios.post(`${apiUrl}/auth/refresh`, {
                    refreshToken,
                });

                if (response.data.status && response.data.data) {
                    const { access_token, refresh_token } = response.data.data;

                    // Salva os novos tokens
                    localStorage.setItem('auth_token', access_token);
                    localStorage.setItem('auth_refresh_token', refresh_token);

                    // Atualiza o header da requisição original
                    originalRequest.headers.Authorization = `Bearer ${access_token}`;

                    // Processa a fila de requisições que falharam
                    processQueue(null, access_token);

                    // Refaz a requisição original
                    return api(originalRequest);
                } else {
                    throw new Error('Falha ao renovar token');
                }
            } catch (refreshError) {
                // Falha no refresh, limpa tudo e redireciona
                processQueue(refreshError, null);
                localStorage.removeItem('auth_token');
                localStorage.removeItem('auth_refresh_token');
                localStorage.removeItem('auth_user');
                window.location.href = '/login';
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

export default api;
