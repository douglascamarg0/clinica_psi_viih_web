// // src/context/AuthContext.tsx
// import {
//   createContext,
//   useContext,
//   useState,
//   useEffect,
//   ReactNode,
// } from "react";
// import { authAPI } from "../../services/api";
// import { User, LoginResponse } from "../../types/auth";

// interface AuthContextType {
//   user: User | null;
//   isLoading: boolean;
//   login: (email: string, password: string) => Promise<boolean>;
//   logout: () => void;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const storedUser = localStorage.getItem("auth_user");
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//     setIsLoading(false);
//   }, []);

//   const login = async (email: string, password: string): Promise<boolean> => {
//     try {
//       const { data } = await authAPI.login(email, password);
//       const response = data as LoginResponse;

//       localStorage.setItem("auth_tokens", JSON.stringify(response.tokens));
//       localStorage.setItem("auth_user", JSON.stringify(response.user));

//       setUser(response.user);
//       return true;
//     } catch (error) {
//       console.error("Login failed:", error);
//       return false;
//     }
//   };

//   const logout = () => {
//     authAPI.logout();
//     setUser(null);
//     localStorage.removeItem("auth_tokens");
//     localStorage.removeItem("auth_user");
//     window.location.href = "/login";
//   };

//   return (
//     <AuthContext.Provider value={{ user, isLoading, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error("useAuth must be used within AuthProvider");
//   }
//   return context;
// };
export default null;