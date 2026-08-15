interface Post {
  id: number;
  title: string;
  author: string;
  createdAt: string;
}

const postList: Post[] = [
  { id: 1, title: "첫 게시글", author: "김개발", createdAt: "2026-08-01" },
  { id: 2, title: "둘째 게시글", author: "이자바", createdAt: "2026-08-02" },
];

function App() {
  return (
    <div>
      <h1>TeamBoard</h1>
      <ul>
        {postList.map(({ id, title, author }) => (
          <li key={id}>{`${title} - ${author}`}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
