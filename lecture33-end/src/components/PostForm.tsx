import { useEffect, useState } from "react";
import Button from "@/components/Button";

interface PostFormProps {
  initialTitle?: string;
  initialContent?: string;
  onSubmitPost: (title: string, content: string) => void;
}

function PostForm({ initialTitle = "", initialContent = "", onSubmitPost }: PostFormProps) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);

  useEffect(() => {
    document.title = title ? `작성 중: ${title}` : "TeamBoard";
  }, [title]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmitPost(title, content);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
        placeholder="제목"
      />
      <p>{title.length}자 입력됨</p>
      <textarea
        value={content}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setContent(e.target.value)}
        placeholder="내용"
      />
      <Button type="submit">저장</Button>
    </form>
  );
}

export default PostForm;
