import PageHeader from "./components/PageHeader";
import PostForm from "./components/PostForm";
import PostListItem from "./components/PostListItem";
import { Post } from "./types/post";

const postList: Post[] = [
  { id: 1, title: "첫 게시글", author: "김개발", createdAt: "2026-08-01", category: "자유" },
  { id: 2, title: "질문 있습니다", author: "이자바", createdAt: "2026-08-02", category: "질문" },
  { id: 3, title: "공지사항입니다", author: "관리자", createdAt: "2026-08-03", category: "공지" },
];

function App() {
  const questionPosts = postList.filter((post) => post.category === "질문");

  const handleDeletePost = (id: number) => {
    console.log(`App이 ${id}번 게시글 삭제 요청을 받음`);
  };

  return (
    <div>
      <PageHeader title="TeamBoard" subtitle="질문 게시판" />
      <PostForm />
      {questionPosts.length > 0 ? ( // length를 그대로 쓰지 않고 > 0으로 명시 비교 (falsy 함정 방지)
        <ul>
          {questionPosts.map((post) => (
            <PostListItem key={post.id} post={post} onDelete={handleDeletePost} />
          ))}
        </ul>
      ) : (
        <p>등록된 질문이 없습니다.</p>
      )}
    </div>
  );
}

export default App;
