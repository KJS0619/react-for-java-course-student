import { useAdminPosts } from "@/hooks/useAdminPosts";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import Button from "@/components/Button";

function AdminPostListPage() {
  const { state, loadPosts, removePost } = useAdminPosts();

  if (state.status === "loading") return <LoadingSpinner />;
  if (state.status === "error") {
    return <ErrorMessage message={state.message} onRetry={loadPosts} />;
  }

  return (
    <ul>
      {state.data.content.map((post) => (
        <li key={post.id}>
          {post.title} - {post.author.nickname}
          <Button variant="danger" onClick={() => removePost(post.id)}>
            삭제
          </Button>
        </li>
      ))}
    </ul>
  );
}

export default AdminPostListPage;
