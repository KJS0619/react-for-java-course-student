import { Post } from "../types/post";

interface PostListItemProps {
  post: Post;
}

function PostListItem({ post }: PostListItemProps) {
  if (!post.title) {
    return null;
  }

  return (
    <li>
      {post.title} - {post.author}
    </li>
  );
}

export default PostListItem;
