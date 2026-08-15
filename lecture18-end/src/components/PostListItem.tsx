import { useState } from "react";
import Button from "@/components/Button";
import { Post } from "@/types/post";

interface PostListItemProps {
  post: Pick<Post, "id" | "title" | "author">;
  onDelete: (id: number) => void;
}

function PostListItem({ post, onDelete }: PostListItemProps) {
  const [isRead, setIsRead] = useState(false);

  if (!post.title) {
    return null;
  }

  return (
    <li>
      <input type="checkbox" checked={isRead} onChange={() => setIsRead(!isRead)} />
      {post.title} - {post.author.nickname}
      <Button variant="danger" onClick={() => onDelete(post.id)}>
        삭제
      </Button>
    </li>
  );
}

export default PostListItem;
