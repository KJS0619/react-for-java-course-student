import { Routes, Route } from "react-router-dom";
import { AuthContext } from "@/context/AuthContext";
import PostListPage from "@/pages/PostListPage";
import { User } from "@/types";

function App() {
  const currentUser: User = { id: 1, email: "kimdev@teamboard.com", nickname: "김개발", role: "USER" };

  return (
    <AuthContext.Provider value={{ currentUser }}>
      <Routes>
        <Route path="/posts" element={<PostListPage />} />
      </Routes>
    </AuthContext.Provider>
  );
}

export default App;
