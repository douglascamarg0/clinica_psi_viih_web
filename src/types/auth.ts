// src/types/auth.ts
export type UserRole = 'client' | 'psychologist' | 'admin';

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    roles?: UserRole[];
    createdAt: string;
    password_access_step?: string | null;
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
