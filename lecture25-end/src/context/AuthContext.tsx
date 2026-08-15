import { createContext, useContext, useState, ReactNode } from "react";
import { User } from "@/types/user";

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, password: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const login = (email: string, _password: string) => {
    // 지금은 서버가 없으니 mock 처리 — 섹션 7에서 실제 API 호출로 교체
    const mockUser: User = { id: 1, email, nickname: "김개발", role: "USER" };
    setCurrentUser(mockUser);
    localStorage.setItem("token", "mock-jwt-token");
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("token");
  };

  return <AuthContext.Provider value={{ currentUser, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth는 AuthContext.Provider 안에서만 사용할 수 있습니다.");
  }
  return context;
}
