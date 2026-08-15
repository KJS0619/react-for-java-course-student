import { User } from "./user";

export interface Comment {
  id: number;
  postId: number;
  author: Pick<User, "id" | "nickname">;
  content: string;
  createdAt: string;
}
