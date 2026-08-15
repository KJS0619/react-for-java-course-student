import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import AdminLayout from "@/components/AdminLayout";
import MainLayout from "@/components/MainLayout";
import PrivateRoute from "@/components/PrivateRoute";
import PostListPage from "@/pages/PostListPage";
import PostDetailPage from "@/pages/PostDetailPage";
import PostFormPage from "@/pages/PostFormPage";
import LoginPage from "@/pages/LoginPage";
import MyPage from "@/pages/MyPage";
import NotFoundPage from "@/pages/NotFoundPage";
import AdminUserListPage from "@/pages/admin/AdminUserListPage";
import AdminPostListPage from "@/pages/admin/AdminPostListPage";
import AdminReportListPage from "@/pages/admin/AdminReportListPage";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/posts" element={<PostListPage />} />
          <Route path="/posts/:id" element={<PostDetailPage />} />
          <Route path="/login" element={<LoginPage />} />

          <Route element={<PrivateRoute />}>
            <Route path="/posts/new" element={<PostFormPage />} />
            <Route path="/posts/:id/edit" element={<PostFormPage />} />
            <Route path="/mypage" element={<MyPage />} />
          </Route>

          <Route element={<PrivateRoute requiredRole="ADMIN" />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin/users" element={<AdminUserListPage />} />
              <Route path="/admin/posts" element={<AdminPostListPage />} />
              <Route path="/admin/reports" element={<AdminReportListPage />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
