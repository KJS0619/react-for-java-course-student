import { Outlet, Link } from "react-router-dom";

function AdminLayout() {
  return (
    <div>
      <aside>
        <Link to="/admin/users">회원 관리</Link>
        <Link to="/admin/posts">게시글 관리</Link>
        <Link to="/admin/reports">신고 처리</Link>
      </aside>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
