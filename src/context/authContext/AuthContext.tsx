// src/context/AuthContext.tsx
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { User as FrontendUser } from "../../types/auth";
import authService, { User as ApiUser } from "../../services/auth/auth.service";
import { showAlert } from "../../utils/sweetAlert";

type UserRole = 'client' | 'psychologist' | 'admin';
type ApiRole = 'pacient' | 'psicologa' | 'admin';

interface AuthContextType {
  user: FrontendUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAccessStepVerified: boolean;
  verifyAccessStep: (password: string) => Promise<boolean>;
  hasRole: (role: UserRole) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mapApiRoleToFrontend = (apiRole: ApiRole | undefined): UserRole => {
  if (apiRole === "psicologa") return "psychologist";
  if (apiRole === "admin") return "admin";
  return "client";
};

const mapApiRolesToFrontend = (apiRoles: ApiRole[] | undefined): UserRole[] => {
  if (!apiRoles || apiRoles.length === 0) return [];
  return apiRoles.map(role => mapApiRoleToFrontend(role));
};

const mapApiUserToUser = (apiUser: ApiUser): FrontendUser => {
  console.log("🔄 [AuthContext] Mapeando usuário da API:", apiUser);

  const frontendRoles = mapApiRolesToFrontend(apiUser.roles);
  const primaryRole = frontendRoles.length > 0 ? frontendRoles[0] : mapApiRoleToFrontend(apiUser.role);

  const mappedUser: FrontendUser = {
    id: String(apiUser.id),
    name: apiUser.name,
    email: apiUser.email,
    role: primaryRole,
    roles: frontendRoles.length > 0 ? frontendRoles : [primaryRole],
    createdAt: apiUser.createdAt,
    password_access_step: apiUser.password_access_step,
  };

  console.log("✅ [AuthContext] Usuário mapeado:", mappedUser);
  return mappedUser;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<FrontendUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAccessStepVerified, setIsAccessStepVerified] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("auth_user");
    const token = localStorage.getItem("auth_token");

    if (storedUser && token) {
      try {
        const apiUser: ApiUser = JSON.parse(storedUser);
        const mappedUser = mapApiUserToUser(apiUser);
        setUser(mappedUser);
      } catch (error) {
        console.error("Erro ao carregar usuário do localStorage:", error);
        authService.logout();
      }
    }
    setIsLoading(false);
  }, []);

  const hasRole = (role: UserRole): boolean => {
    if (!user) return false;
    return user.roles?.includes(role) || user.role === role;
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      console.log("🔑 [AuthContext] Iniciando login:", { email });
      setIsLoading(true);
      const result = await authService.login({ email, password });
      console.log("📦 [AuthContext] Resultado do login:", result);

      if (result.status && result.data) {
        console.log(
          "👤 [AuthContext] Dados do usuário recebidos:",
          result.data.user
        );
        const mappedUser = mapApiUserToUser(result.data.user);
        console.log("🔄 [AuthContext] Usuário mapeado:", mappedUser);
        setUser(mappedUser);
        return true;
      } else {
        console.warn("⚠️ [AuthContext] Login falhou:", result.message);
        if (result.message) {
          showAlert.error("Erro", result.message);
        } else {
          showAlert.error("Erro", "Credenciais inválidas");
        }
        return false;
      }
    } catch (error: any) {
      console.error("❌ [AuthContext] Erro ao fazer login:", error);
      console.error("❌ [AuthContext] Detalhes:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Erro ao fazer login. Tente novamente.";
      showAlert.error("Erro", errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setIsAccessStepVerified(false);
  };

  const verifyAccessStep = async (password: string): Promise<boolean> => {
    try {
      const result = await authService.validateAccessStep(password);
      if (result.status) {
        setIsAccessStepVerified(true);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Erro ao validar senha Access Step:", error);
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        logout,
        isAccessStepVerified,
        verifyAccessStep,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
