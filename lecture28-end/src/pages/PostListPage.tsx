import PageHeader from "@/components/PageHeader";
import PostListItem from "@/components/PostListItem";
import { usePostList } from "@/hooks/usePostList";

function PostListPage() {
  const { postPage, deletePost } = usePostList();
  const questionPosts = postPage.content.filter((post) => post.category === "질문");

  return (
    <div>
      <PageHeader title="TeamBoard" subtitle="질문 게시판" />
      {questionPosts.length > 0 ? ( // length를 그대로 쓰지 않고 > 0으로 명시 비교 (falsy 함정 방지)
        <ul>
          {questionPosts.map((post) => (
            <PostListItem key={post.id} post={post} onDelete={deletePost} />
          ))}
        </ul>
      ) : (
        <p>등록된 질문이 없습니다.</p>
      )}
    </div>
  );
}

export default PostListPage;
