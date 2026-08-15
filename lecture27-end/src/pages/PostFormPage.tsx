import { useParams, useNavigate } from "react-router-dom";
import PostForm from "@/components/PostForm";
import { usePostList } from "@/hooks/usePostList";
import { useAuth } from "@/context/AuthContext";
import { Post, PageResponse } from "@/types";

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

function PostFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);
  const { currentUser } = useAuth();

  const { postPage, createPost, updatePost } = usePostList(initialPostPage);
  const existingPost = isEditMode ? postPage.content.find((p) => p.id === Number(id)) : undefined;

  if (!currentUser) return null; // PrivateRoute가 이미 막아주지만 타입 안전을 위해

  const handleSubmitPost = (title: string, author: string) => {
    if (isEditMode && existingPost) {
      updatePost(existingPost.id, { title });
      navigate(`/posts/${existingPost.id}`);
    } else {
      const newId = Date.now(); // 임시 id 생성 — 실제로는 섹션 7에서 서버가 생성해줌
      createPost({
        id: newId,
        title,
        content: "",
        author: { id: currentUser.id, nickname: author },
        category: "자유",
        viewCount: 0,
        createdAt: new Date().toISOString(),
      });
      navigate(`/posts/${newId}`);
    }
  };

  return (
    <PostForm
      initialTitle={existingPost?.title}
      initialAuthor={existingPost?.author.nickname}
      onSubmitPost={handleSubmitPost}
    />
  );
}

export default PostFormPage;
