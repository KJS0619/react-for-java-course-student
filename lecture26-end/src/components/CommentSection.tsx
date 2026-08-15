import { useState } from "react";
import Button from "@/components/Button";
import { Comment } from "@/types/comment";

interface CommentSectionProps {
  postId: number;
  comments: Comment[];
  onAddComment: (postId: number, content: string) => void;
}

function CommentSection({ postId, comments, onAddComment }: CommentSectionProps) {
  const [content, setContent] = useState("");
  const postComments = comments.filter((c) => c.postId === postId);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!content) return;
    onAddComment(postId, content);
    setContent("");
  };

  return (
    <div>
      <ul>
        {postComments.map((comment) => (
          <li key={comment.id}>
            {comment.author.nickname}: {comment.content}
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input
          value={content}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setContent(e.target.value)}
          placeholder="댓글을 입력하세요"
        />
        <Button type="submit">등록</Button>
      </form>
    </div>
  );
}

export default CommentSection;
