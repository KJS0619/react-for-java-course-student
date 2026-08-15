import { Outlet, Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

function MainLayout() {
  const { currentUser, logout } = useAuth();

  return (
    <div>
      <nav>
        <Link to="/posts">게시글 목록</Link>
        {currentUser ? (
          <>
            <Link to="/posts/new">글쓰기</Link>
            <span>{currentUser.nickname}님</span>
            <button onClick={logout}>로그아웃</button>
          </>
        ) : (
          <Link to="/login">로그인</Link>
        )}
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
