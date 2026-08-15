import { useState, useEffect } from "react";
import axios from "axios";
import { fetchPosts, deletePostApi, createPostApi } from "@/api/postApi";
import { useDebounce } from "@/hooks/useDebounce";
import { Post } from "@/types/post";
import { PostListState } from "@/types/common";

export function usePostList() {
  const [state, setState] = useState<PostListState>({ status: "loading" });
  const [category, setCategory] = useState<string | undefined>(undefined);
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(0);
  const debouncedKeyword = useDebounce(keyword, 300);

  const loadPosts = async () => {
    setState({ status: "loading" });
    try {
      const data = await fetchPosts({ page, category, keyword: debouncedKeyword });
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
    // 의도적으로 loadPosts를 의존성 배열에서 제외함 — loadPosts는 매 렌더마다 새로 만들어지는 함수라
    // 포함시키면 무한 루프가 됨. page/category/debouncedKeyword가 바뀔 때만 재요청하는 게 목적.
  }, [page, category, debouncedKeyword]);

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

  return {
    state,
    category,
    setCategory,
    keyword,
    setKeyword,
    page,
    setPage,
    loadPosts,
    deletePost,
    createPost,
    updatePost,
  };
}
