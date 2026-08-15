import { useParams, useNavigate } from "react-router-dom";
import PostForm from "@/components/PostForm";
import { usePostList } from "@/hooks/usePostList";
import { useAuth } from "@/context/AuthContext";

function PostFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);
  const { currentUser } = useAuth();

  const { postPage, createPost, updatePost } = usePostList();
  const existingPost = isEditMode ? postPage.content.find((p) => p.id === Number(id)) : undefined;

  if (!currentUser) return null; // PrivateRoute가 이미 막아주지만 타입 안전을 위해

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
