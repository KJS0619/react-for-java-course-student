import { useParams } from "react-router-dom";
import CommentSection from "@/components/CommentSection";
import NotFoundPage from "@/pages/NotFoundPage";
import { usePostList } from "@/hooks/usePostList";
import { useComments } from "@/hooks/useComments";

function PostDetailPage() {
  const { id } = useParams();
  const { postPage } = usePostList();
  const post = postPage.content.find((p) => p.id === Number(id));

  const { comments, addComment } = useComments(Number(id));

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
