import { Post } from "../types/post";

interface PostListItemProps {
  post: Post;
  onDelete: (id: number) => void;
}

function PostListItem({ post, onDelete }: PostListItemProps) {
  if (!post.title) {
    return null;
  }

  return (
    <li>
      {post.title} - {post.author}
      <button onClick={() => onDelete(post.id)}>삭제</button>
    </li>
  );
}

export default PostListItem;
