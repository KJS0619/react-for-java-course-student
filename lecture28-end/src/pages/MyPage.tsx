import PostListItem from "@/components/PostListItem";
import { usePostList } from "@/hooks/usePostList";
import { useAuth } from "@/context/AuthContext";

function MyPage() {
  const { currentUser } = useAuth();
  const { postPage, deletePost } = usePostList();

  if (!currentUser) return null; // PrivateRoute가 이미 막아주지만 타입 안전을 위해

  const myPosts = postPage.content.filter((post) => post.author.id === currentUser.id);

  return (
    <ul>
      {myPosts.map((post) => (
        <PostListItem key={post.id} post={post} onDelete={deletePost} />
      ))}
    </ul>
  );
}

export default MyPage;
