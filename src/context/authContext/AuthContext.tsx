// src/context/AuthContext.tsx
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../../types/auth';
import authService, { User as ApiUser } from '../../services/auth/auth.service';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Converte o usuário da API para o formato esperado pelo frontend
const mapApiUserToUser = (apiUser: ApiUser): User => {
  console.log('🔄 [AuthContext] Mapeando usuário da API:', apiUser);
  
  // Mapeia o role do banco de dados para o formato do frontend
  let frontendRole: 'client' | 'psychologist' = 'client';
  if (apiUser.role === 'psicologa') {
    frontendRole = 'psychologist';
  } else if (apiUser.role === 'pacient') {
    frontendRole = 'client';
  } else {
    // Fallback: se não tiver role, tenta determinar pelo email
    const emailLower = apiUser.email.toLowerCase();
    if (emailLower.includes('vitoria') || emailLower.includes('psico') || emailLower.includes('psicologa')) {
      frontendRole = 'psychologist';
    }
  }
  
  const mappedUser = {
    id: String(apiUser.id),
    name: apiUser.name,
    email: apiUser.email,
    role: frontendRole,
  };
  
  console.log('✅ [AuthContext] Usuário mapeado:', mappedUser);
  return mappedUser;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verifica se há um usuário salvo no localStorage
    const storedUser = localStorage.getItem('auth_user');
    const token = localStorage.getItem('auth_token');
    
    if (storedUser && token) {
      try {
        const apiUser: ApiUser = JSON.parse(storedUser);
        const mappedUser = mapApiUserToUser(apiUser);
        setUser(mappedUser);
      } catch (error) {
        console.error('Erro ao carregar usuário do localStorage:', error);
        // Limpa dados inválidos
        authService.logout();
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      console.log('🔑 [AuthContext] Iniciando login:', { email });
      setIsLoading(true);
      const result = await authService.login({ email, password });
      console.log('📦 [AuthContext] Resultado do login:', result);

      if (result.status && result.data) {
        console.log('👤 [AuthContext] Dados do usuário recebidos:', result.data.user);
        // Mapeia o usuário da API para o formato esperado
        const mappedUser = mapApiUserToUser(result.data.user);
        console.log('🔄 [AuthContext] Usuário mapeado:', mappedUser);
        setUser(mappedUser);
        return true;
      } else {
        // Mostra mensagem de erro se houver
        console.warn('⚠️ [AuthContext] Login falhou:', result.message);
        if (result.message) {
          alert(result.message);
        } else {
          alert('Credenciais inválidas');
        }
        return false;
      }
    } catch (error: any) {
      console.error('❌ [AuthContext] Erro ao fazer login:', error);
      console.error('❌ [AuthContext] Detalhes:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      const errorMessage = error.response?.data?.message || error.message || 'Erro ao fazer login. Tente novamente.';
      alert(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};