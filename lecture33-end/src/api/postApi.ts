import apiClient from "./client";
import { Post } from "@/types/post";
import { PageResponse } from "@/types/common";

interface FetchPostsParams {
  page?: number;
  category?: string;
  keyword?: string;
}

export async function fetchPosts(params: FetchPostsParams = {}): Promise<PageResponse<Post>> {
  try {
    const response = await apiClient.get<PageResponse<Post>>("/api/posts", { params });
    return response.data;
  } catch (error) {
    console.error("게시글 목록 조회 실패", error);
    throw error;
  }
}

export async function fetchPostById(id: number): Promise<Post> {
  const response = await apiClient.get<Post>(`/api/posts/${id}`);
  return response.data;
}

export async function createPostApi(title: string, content: string): Promise<Post> {
  const response = await apiClient.post<Post>("/api/posts", { title, content });
  return response.data;
}

export async function deletePostApi(id: number): Promise<void> {
  await apiClient.delete(`/api/posts/${id}`);
}
