import { useState, useEffect } from "react";
import { fetchAllPosts, deleteAdminPost } from "@/api/adminApi";
import { AsyncState, PageResponse } from "@/types/common";
import { Post } from "@/types/post";

export function useAdminPosts() {
  const [state, setState] = useState<AsyncState<PageResponse<Post>>>({ status: "loading" });

  const loadPosts = async () => {
    setState({ status: "loading" });
    try {
      const data = await fetchAllPosts();
      setState({ status: "success", data });
    } catch {
      setState({ status: "error", message: "게시글 목록을 불러오지 못했습니다." });
    }
  };

  const removePost = async (id: number) => {
    await deleteAdminPost(id);
    loadPosts();
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return { state, loadPosts, removePost };
}
