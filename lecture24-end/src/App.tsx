import { Routes, Route } from "react-router-dom";
import { AuthContext } from "@/context/AuthContext";
import MainLayout from "@/components/MainLayout";
import PostListPage from "@/pages/PostListPage";
import PostDetailPage from "@/pages/PostDetailPage";
import PostFormPage from "@/pages/PostFormPage";
import { User } from "@/types";

function App() {
  const currentUser: User = { id: 1, email: "kimdev@teamboard.com", nickname: "김개발", role: "USER" };

  return (
    <AuthContext.Provider value={{ currentUser }}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/posts" element={<PostListPage />} />
          <Route path="/posts/new" element={<PostFormPage />} />
          <Route path="/posts/:id" element={<PostDetailPage />} />
          <Route path="/posts/:id/edit" element={<PostFormPage />} />
        </Route>
      </Routes>
    </AuthContext.Provider>
  );
}

export default App;
