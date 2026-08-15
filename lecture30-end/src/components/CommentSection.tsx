import { useState } from "react";
import Button from "@/components/Button";
import { Comment } from "@/types/comment";

interface CommentSectionProps {
  comments: Comment[];
  onAddComment: (content: string) => void;
}

function CommentSection({ comments, onAddComment }: CommentSectionProps) {
  const [content, setContent] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!content) return;
    onAddComment(content);
    setContent("");
  };

  return (
    <div>
      <ul>
        {comments.map((comment) => (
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
