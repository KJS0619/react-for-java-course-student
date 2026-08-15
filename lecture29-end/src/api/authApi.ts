import apiClient from "./client";
import { User } from "@/types/user";

interface LoginResponse {
  token: string;
  user: User;
}

export async function loginApi(email: string, password: string): Promise<LoginResponse> {
  const response = await apiClient.post<LoginResponse>("/api/auth/login", { email, password });
  return response.data;
}
