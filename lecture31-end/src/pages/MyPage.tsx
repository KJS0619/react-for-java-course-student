import ErrorMessage from "@/components/ErrorMessage";
import LoadingSpinner from "@/components/LoadingSpinner";
import PostListItem from "@/components/PostListItem";
import { usePostList } from "@/hooks/usePostList";
import { useAuth } from "@/context/AuthContext";

function MyPage() {
  const { currentUser } = useAuth();
  const { state, loadPosts, deletePost } = usePostList();

  if (!currentUser) return null; // PrivateRoute가 이미 막아주지만 타입 안전을 위해

  if (state.status === "loading") {
    return <LoadingSpinner />;
  }

  if (state.status === "error") {
    return <ErrorMessage message={state.message} onRetry={loadPosts} />;
  }

  const myPosts = state.data.content.filter((post) => post.author.id === currentUser.id);

  return (
    <ul>
      {myPosts.map((post) => (
        <PostListItem key={post.id} post={post} onDelete={deletePost} />
      ))}
    </ul>
  );
}

export default MyPage;
