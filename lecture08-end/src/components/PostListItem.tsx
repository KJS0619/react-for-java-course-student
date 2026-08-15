import { Post } from "../types/post";

interface PostListItemProps {
  post: Post;
}

function PostListItem({ post }: PostListItemProps) {
  return (
    <li>
      {post.title} - {post.author}
    </li>
  );
}

export default PostListItem;
