import apiClient from "./client";
import { Comment } from "@/types/comment";

export async function fetchComments(postId: number): Promise<Comment[]> {
  const response = await apiClient.get<Comment[]>(`/api/posts/${postId}/comments`);
  return response.data;
}

export async function createCommentApi(postId: number, content: string): Promise<Comment> {
  const response = await apiClient.post<Comment>(`/api/posts/${postId}/comments`, { content });
  return response.data;
}
