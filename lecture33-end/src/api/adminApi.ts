import apiClient from "./client";
import { User } from "@/types/user";
import { Post } from "@/types/post";
import { Report } from "@/types/report";
import { PageResponse } from "@/types/common";

export async function fetchUsers(): Promise<PageResponse<User>> {
  const response = await apiClient.get<PageResponse<User>>("/api/admin/users");
  return response.data;
}

export async function updateUserRole(id: number, role: "USER" | "ADMIN"): Promise<User> {
  const response = await apiClient.patch<User>(`/api/admin/users/${id}/role`, { role });
  return response.data;
}

export async function fetchAllPosts(): Promise<PageResponse<Post>> {
  const response = await apiClient.get<PageResponse<Post>>("/api/admin/posts");
  return response.data;
}

export async function deleteAdminPost(id: number): Promise<void> {
  await apiClient.delete(`/api/admin/posts/${id}`);
}

export async function fetchReports(): Promise<PageResponse<Report>> {
  const response = await apiClient.get<PageResponse<Report>>("/api/admin/reports");
  return response.data;
}

export async function resolveReport(id: number): Promise<Report> {
  const response = await apiClient.patch<Report>(`/api/admin/reports/${id}/resolve`, {});
  return response.data;
}
