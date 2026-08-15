import { User } from "./user";
import { Post } from "./post";

export interface Report {
  id: number;
  post: Pick<Post, "id" | "title">;
  reporter: Pick<User, "id" | "nickname">;
  reason: string;
  status: "PENDING" | "RESOLVED";
  createdAt: string;
}
