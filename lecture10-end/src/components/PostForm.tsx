function PostForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    console.log({
      title: formData.get("title"),
      author: formData.get("author"),
    });
    e.currentTarget.reset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" placeholder="제목" />
      <input name="author" placeholder="작성자" />
      <button type="submit">등록</button>
    </form>
  );
}

export default PostForm;
