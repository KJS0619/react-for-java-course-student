import { useEffect, useState } from "react";
import Button from "@/components/Button";

interface PostFormProps {
  onCreate: (title: string, author: string) => void;
}

function PostForm({ onCreate }: PostFormProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  useEffect(() => {
    document.title = title ? `작성 중: ${title}` : "TeamBoard";
  }, [title]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onCreate(title, author);
    setTitle("");
    setAuthor("");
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
      <Button type="submit">등록</Button>
    </form>
  );
}

export default PostForm;
