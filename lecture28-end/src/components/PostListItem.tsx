import { Link } from "react-router-dom";
import Button from "@/components/Button";
import { useAuth } from "@/context/AuthContext";
import { Post } from "@/types/post";

interface PostListItemProps {
  post: Pick<Post, "id" | "title" | "author">;
  onDelete: (id: number) => void;
}

function PostListItem({ post, onDelete }: PostListItemProps) {
  const { currentUser } = useAuth();
  const isMyPost = currentUser !== null && post.author.id === currentUser.id;

  if (!post.title) {
    return null;
  }

  return (
    <li>
      <Link to={`/posts/${post.id}`}>{post.title}</Link> - {post.author.nickname}
      {isMyPost && (
        <Button variant="danger" onClick={() => onDelete(post.id)}>
          삭제
        </Button>
      )}
    </li>
  );
}

export default PostListItem;
