import ErrorMessage from "@/components/ErrorMessage";
import LoadingSpinner from "@/components/LoadingSpinner";
import PageHeader from "@/components/PageHeader";
import Pagination from "@/components/Pagination";
import PostListItem from "@/components/PostListItem";
import { usePostList } from "@/hooks/usePostList";

function PostListPage() {
  const { state, category, setCategory, keyword, setKeyword, page, setPage, loadPosts, deletePost } =
    usePostList();

  return (
    <div>
      <PageHeader title="TeamBoard" subtitle="게시판" />
      <input
        value={keyword}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setKeyword(e.target.value)}
        placeholder="검색"
      />
      <select
        value={category ?? ""}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setCategory(e.target.value || undefined)}
      >
        <option value="">전체</option>
        <option value="질문">질문</option>
        <option value="자유">자유</option>
        <option value="공지">공지</option>
      </select>

      {state.status === "loading" && <LoadingSpinner />}
      {state.status === "error" && <ErrorMessage message={state.message} onRetry={loadPosts} />}
      {state.status === "success" && (
        <>
          {state.data.content.length > 0 ? (
            <ul>
              {state.data.content.map((post) => (
                <PostListItem key={post.id} post={post} onDelete={deletePost} />
              ))}
            </ul>
          ) : (
            <p>등록된 게시글이 없습니다.</p>
          )}
          <Pagination currentPage={page} totalPages={state.data.totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}

export default PostListPage;
