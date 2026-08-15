import { useState, useEffect } from "react";
import axios from "axios";
import { fetchPosts, deletePostApi, createPostApi } from "@/api/postApi";
import { Post } from "@/types/post";
import { PostListState } from "@/types/common";

export function usePostList() {
  const [state, setState] = useState<PostListState>({ status: "loading" });

  const loadPosts = async () => {
    setState({ status: "loading" });
    try {
      const data = await fetchPosts();
      setState({ status: "success", data });
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? (error.response?.data?.message ?? "게시글을 불러오지 못했습니다.")
        : "게시글을 불러오지 못했습니다.";
      setState({ status: "error", message });
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const deletePost = async (id: number) => {
    await deletePostApi(id);
    setState((prev) =>
      prev.status === "success"
        ? { ...prev, data: { ...prev.data, content: prev.data.content.filter((post) => post.id !== id) } }
        : prev,
    );
  };

  const createPost = async (title: string, content: string) => {
    const newPost = await createPostApi(title, content);
    setState((prev) =>
      prev.status === "success"
        ? {
            ...prev,
            data: {
              ...prev.data,
              content: [newPost, ...prev.data.content],
              totalElements: prev.data.totalElements + 1,
            },
          }
        : prev,
    );
  };

  const updatePost = (id: number, updates: Partial<Post>) => {
    setState((prev) =>
      prev.status === "success"
        ? {
            ...prev,
            data: {
              ...prev.data,
              content: prev.data.content.map((post) => (post.id === id ? { ...post, ...updates } : post)),
            },
          }
        : prev,
    );
  };

  return { state, loadPosts, deletePost, createPost, updatePost };
}
