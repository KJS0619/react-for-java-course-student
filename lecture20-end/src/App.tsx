import { useState } from "react";
import CommentSection from "@/components/CommentSection";
import PageHeader from "@/components/PageHeader";
import PostForm from "@/components/PostForm";
import PostListItem from "@/components/PostListItem";
import { AuthContext } from "@/context/AuthContext";
import { Post, PageResponse, User, Comment } from "@/types";

const initialPostPage: PageResponse<Post> = {
  content: [
    {
      id: 1,
      title: "첫 게시글",
      content: "안녕하세요, 첫 게시글입니다.",
      author: { id: 1, nickname: "김개발" },
      category: "자유",
      viewCount: 12,
      createdAt: "2026-08-01",
    },
    {
      id: 2,
      title: "질문 있습니다",
      content: "React 상태 관리는 언제 배우나요?",
      author: { id: 2, nickname: "이자바" },
      category: "질문",
      viewCount: 5,
      createdAt: "2026-08-02",
    },
    {
      id: 3,
      title: "공지사항입니다",
      content: "TeamBoard 오픈을 환영합니다.",
      author: { id: 3, nickname: "관리자" },
      category: "공지",
      viewCount: 30,
      createdAt: "2026-08-03",
    },
  ],
  page: 0,
  totalPages: 1,
  totalElements: 3,
};

const initialComments: Comment[] = [
  {
    id: 1,
    postId: 1,
    author: { id: 2, nickname: "이자바" },
    content: "반갑습니다!",
    createdAt: "2026-08-01",
  },
];

function App() {
  const [postPage, setPostPage] = useState<PageResponse<Post>>(initialPostPage);
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const currentUser: User = { id: 1, email: "kimdev@teamboard.com", nickname: "김개발", role: "USER" };

  const handleDeletePost = (id: number) => {
    setPostPage({
      ...postPage,
      content: postPage.content.filter((post) => post.id !== id),
    });
  };

  const handleCreatePost = (title: string, authorNickname: string) => {
    const newPost: Post = {
      id: Date.now(), // 임시 id 생성 — 실제로는 섹션 7에서 서버가 생성해줌
      title,
      content: "",
      author: { id: currentUser.id, nickname: authorNickname },
      category: "자유",
      viewCount: 0,
      createdAt: new Date().toISOString(),
    };

    setPostPage({
      ...postPage,
      content: [newPost, ...postPage.content],
      totalElements: postPage.totalElements + 1,
    });
  };

  const handleAddComment = (postId: number, content: string) => {
    const newComment: Comment = {
      id: Date.now(),
      postId,
      author: { id: currentUser.id, nickname: currentUser.nickname },
      content,
      createdAt: new Date().toISOString(),
    };
    setComments([...comments, newComment]);
  };

  const questionPosts = postPage.content.filter((post) => post.category === "질문");
  const firstPost = postPage.content[0];

  return (
    <AuthContext.Provider value={{ currentUser }}>
      <PageHeader title="TeamBoard" subtitle="질문 게시판" />
      <PostForm onCreate={handleCreatePost} />
      {questionPosts.length > 0 ? ( // length를 그대로 쓰지 않고 > 0으로 명시 비교 (falsy 함정 방지)
        <ul>
          {questionPosts.map((post) => (
            <PostListItem key={post.id} post={post} onDelete={handleDeletePost} />
          ))}
        </ul>
      ) : (
        <p>등록된 질문이 없습니다.</p>
      )}
      {/* 임시 테스트용 — 진짜 게시글 상세 페이지는 섹션 6(23강)에서 완성됨 */}
      {firstPost && (
        <CommentSection postId={firstPost.id} comments={comments} onAddComment={handleAddComment} />
      )}
    </AuthContext.Provider>
  );
}

export default App;
