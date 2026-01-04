// Exportações centralizadas dos serviços
export { default as api } from './api';
export { default as authService } from './auth/auth.service';
export { default as usersService } from './users/users.service';

// Exportar tipos
export type { LoginDto, RegisterDto, ResultDTO, User, LoginResponse } from './auth/auth.service';
export type { CreateUserDto, UpdateUserDto } from './users/users.service';
