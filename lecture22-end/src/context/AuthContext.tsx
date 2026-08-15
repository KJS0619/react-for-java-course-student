import { createContext, useContext } from "react";
import { User } from "@/types/user";

interface AuthContextType {
  currentUser: User;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth는 AuthContext.Provider 안에서만 사용할 수 있습니다.");
  }
  return context;
}
