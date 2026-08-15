import { useState, useEffect } from "react";
import { fetchPosts, deletePostApi, createPostApi } from "@/api/postApi";
import { Post } from "@/types/post";
import { PageResponse } from "@/types/common";

const emptyPage: PageResponse<Post> = { content: [], page: 0, totalPages: 0, totalElements: 0 };

export function usePostList() {
  const [postPage, setPostPage] = useState<PageResponse<Post>>(emptyPage);

  useEffect(() => {
    fetchPosts().then((data) => setPostPage(data));
  }, []);

  const deletePost = async (id: number) => {
    await deletePostApi(id);
    setPostPage((prev) => ({
      ...prev,
      content: prev.content.filter((post) => post.id !== id),
    }));
  };

  const createPost = async (title: string, content: string) => {
    const newPost = await createPostApi(title, content);
    setPostPage((prev) => ({
      ...prev,
      content: [newPost, ...prev.content],
      totalElements: prev.totalElements + 1,
    }));
  };

  const updatePost = (id: number, updates: Partial<Post>) => {
    setPostPage((prev) => ({
      ...prev,
      content: prev.content.map((post) => (post.id === id ? { ...post, ...updates } : post)),
    }));
  };

  return { postPage, deletePost, createPost, updatePost };
}
