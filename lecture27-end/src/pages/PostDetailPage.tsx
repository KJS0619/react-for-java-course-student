import { useParams } from "react-router-dom";
import CommentSection from "@/components/CommentSection";
import NotFoundPage from "@/pages/NotFoundPage";
import { usePostList } from "@/hooks/usePostList";
import { useComments } from "@/hooks/useComments";
import { useAuth } from "@/context/AuthContext";
import { Post, PageResponse, Comment } from "@/types";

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

function PostDetailPage() {
  const { id } = useParams();
  const { postPage } = usePostList(initialPostPage);
  const { comments, addComment } = useComments(initialComments);
  const { currentUser } = useAuth();

  const post = postPage.content.find((p) => p.id === Number(id));

  if (!post) {
    return <NotFoundPage />;
  }

  const handleAddComment = (postId: number, content: string) => {
    if (!currentUser) return; // 로그인 안 한 사용자는 댓글을 달 수 없음
    addComment({
      id: Date.now(),
      postId,
      author: { id: currentUser.id, nickname: currentUser.nickname },
      content,
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.author.nickname}</p>
      <p>{post.content}</p>
      <CommentSection postId={post.id} comments={comments} onAddComment={handleAddComment} />
    </div>
  );
}

export default PostDetailPage;
