import { User } from "./user";

export interface Post {
  id: number;
  title: string;
  content: string;
  author: Pick<User, "id" | "nickname">;
  category: "자유" | "질문" | "공지";
  viewCount: number;
  createdAt: string;
}
