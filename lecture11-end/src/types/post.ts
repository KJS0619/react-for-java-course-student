export interface Post {
  id: number;
  title: string;
  author: string;
  createdAt: string;
  category: "자유" | "질문" | "공지";
}
