import { useState } from "react";
import { Comment } from "@/types/comment";

export function useComments(initialData: Comment[]) {
  const [comments, setComments] = useState<Comment[]>(initialData);

  const addComment = (newComment: Comment) => {
    setComments([...comments, newComment]);
  };

  const getCommentsByPostId = (postId: number) => {
    return comments.filter((c) => c.postId === postId);
  };

  return { comments, addComment, getCommentsByPostId };
}
