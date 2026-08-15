import { useEffect, useState } from "react";
import Button from "@/components/Button";

interface PostFormProps {
  initialTitle?: string;
  initialAuthor?: string;
  onSubmitPost: (title: string, author: string) => void;
}

function PostForm({ initialTitle = "", initialAuthor = "", onSubmitPost }: PostFormProps) {
  const [title, setTitle] = useState(initialTitle);
  const [author, setAuthor] = useState(initialAuthor);

  useEffect(() => {
    document.title = title ? `작성 중: ${title}` : "TeamBoard";
  }, [title]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmitPost(title, author);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
        placeholder="제목"
      />
      <p>{title.length}자 입력됨</p>
      <input
        value={author}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAuthor(e.target.value)}
        placeholder="작성자"
      />
      <Button type="submit">저장</Button>
    </form>
  );
}

export default PostForm;
