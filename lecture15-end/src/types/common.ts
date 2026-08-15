import { Post } from "./post";

export interface PageResponse<T> {
  content: T[];
  page: number;
  totalPages: number;
  totalElements: number;
}

export type PostListState =
  | { status: "loading" }
  | { status: "success"; data: PageResponse<Post> }
  | { status: "error"; message: string };
