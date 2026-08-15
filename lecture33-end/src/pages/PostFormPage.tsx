import { useParams, useNavigate } from "react-router-dom";
import ErrorMessage from "@/components/ErrorMessage";
import LoadingSpinner from "@/components/LoadingSpinner";
import PostForm from "@/components/PostForm";
import { usePostList } from "@/hooks/usePostList";
import { useAuth } from "@/context/AuthContext";

function PostFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);
  const { currentUser } = useAuth();

  const { state, loadPosts, createPost, updatePost } = usePostList();

  if (!currentUser) return null; // PrivateRoute가 이미 막아주지만 타입 안전을 위해

  if (state.status === "loading") {
    return <LoadingSpinner />;
  }

  if (state.status === "error") {
    return <ErrorMessage message={state.message} onRetry={loadPosts} />;
  }

  const existingPost = isEditMode ? state.data.content.find((p) => p.id === Number(id)) : undefined;

  const handleSubmitPost = async (title: string, content: string) => {
    if (isEditMode && existingPost) {
      updatePost(existingPost.id, { title, content });
      navigate(`/posts/${existingPost.id}`);
    } else {
      await createPost(title, content);
      navigate("/posts");
    }
  };

  return (
    <PostForm
      initialTitle={existingPost?.title}
      initialContent={existingPost?.content}
      onSubmitPost={handleSubmitPost}
    />
  );
}

export default PostFormPage;
