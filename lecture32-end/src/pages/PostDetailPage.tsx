import { useParams } from "react-router-dom";
import CommentSection from "@/components/CommentSection";
import ErrorMessage from "@/components/ErrorMessage";
import LoadingSpinner from "@/components/LoadingSpinner";
import NotFoundPage from "@/pages/NotFoundPage";
import { usePostList } from "@/hooks/usePostList";
import { useComments } from "@/hooks/useComments";

function PostDetailPage() {
  const { id } = useParams();
  const { state, loadPosts } = usePostList();
  const { comments, addComment } = useComments(Number(id));

  if (state.status === "loading") {
    return <LoadingSpinner />;
  }

  if (state.status === "error") {
    return <ErrorMessage message={state.message} onRetry={loadPosts} />;
  }

  const post = state.data.content.find((p) => p.id === Number(id));

  if (!post) {
    return <NotFoundPage />;
  }

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.author.nickname}</p>
      <p>{post.content}</p>
      <CommentSection comments={comments} onAddComment={addComment} />
    </div>
  );
}

export default PostDetailPage;
