import { useState, useEffect } from "react";
import { fetchComments, createCommentApi } from "@/api/commentApi";
import { Comment } from "@/types/comment";

export function useComments(postId: number) {
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    fetchComments(postId).then(setComments);
  }, [postId]);

  const addComment = async (content: string) => {
    const newComment = await createCommentApi(postId, content);
    setComments((prev) => [...prev, newComment]);
  };

  return { comments, addComment };
}
