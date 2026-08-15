import { Outlet, Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

function MainLayout() {
  const { currentUser } = useAuth();

  return (
    <div>
      <nav>
        <Link to="/posts">게시글 목록</Link>
        <Link to="/posts/new">글쓰기</Link>
        <span>{currentUser.nickname}님</span>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
