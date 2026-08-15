import { useState, useEffect } from "react";
import { fetchUsers, updateUserRole } from "@/api/adminApi";
import { AsyncState, PageResponse } from "@/types/common";
import { User } from "@/types/user";

export function useAdminUsers() {
  const [state, setState] = useState<AsyncState<PageResponse<User>>>({ status: "loading" });

  const loadUsers = async () => {
    setState({ status: "loading" });
    try {
      const data = await fetchUsers();
      setState({ status: "success", data });
    } catch {
      setState({ status: "error", message: "회원 목록을 불러오지 못했습니다." });
    }
  };

  const changeRole = async (id: number, role: "USER" | "ADMIN") => {
    await updateUserRole(id, role);
    loadUsers(); // 변경 후 목록 다시 불러오기
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return { state, loadUsers, changeRole };
}
