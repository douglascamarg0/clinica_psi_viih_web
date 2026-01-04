// src/types/auth.ts
export interface User {
    id: string;
    name: string;
    email: string;
    role: 'client' | 'psychologist';
}

export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
}

export interface LoginResponse {
    user: User;
    tokens: AuthTokens;
}
