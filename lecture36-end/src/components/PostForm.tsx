import { useEffect, useState } from "react";
import Button from "@/components/Button";

interface PostFormProps {
  initialTitle?: string;
  initialContent?: string;
  onSubmitPost: (title: string, content: string) => Promise<void>;
}

function PostForm({ initialTitle = "", initialContent = "", onSubmitPost }: PostFormProps) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = title ? `작성 중: ${title}` : "TeamBoard";
  }, [title]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmitPost(title, content);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="post-title">제목</label>
      <input
        id="post-title"
        value={title}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
        placeholder="제목"
      />
      <p>{title.length}자 입력됨</p>
      <label htmlFor="post-content">내용</label>
      <textarea
        id="post-content"
        value={content}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setContent(e.target.value)}
        placeholder="내용"
      />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "등록 중..." : "저장"}
      </Button>
    </form>
  );
}

export default PostForm;
