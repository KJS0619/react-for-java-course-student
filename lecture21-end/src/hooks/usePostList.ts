import { useState } from "react";
import { Post } from "@/types/post";
import { PageResponse } from "@/types/common";

export function usePostList(initialData: PageResponse<Post>) {
  const [postPage, setPostPage] = useState<PageResponse<Post>>(initialData);

  const deletePost = (id: number) => {
    setPostPage({
      ...postPage,
      content: postPage.content.filter((post) => post.id !== id),
    });
  };

  const createPost = (newPost: Post) => {
    setPostPage({
      ...postPage,
      content: [newPost, ...postPage.content],
      totalElements: postPage.totalElements + 1,
    });
  };

  return { postPage, deletePost, createPost };
}
