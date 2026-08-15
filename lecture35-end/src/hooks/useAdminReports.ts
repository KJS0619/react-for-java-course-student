import { useState, useEffect } from "react";
import { fetchReports, resolveReport } from "@/api/adminApi";
import { AsyncState, PageResponse } from "@/types/common";
import { Report } from "@/types/report";

export function useAdminReports() {
  const [state, setState] = useState<AsyncState<PageResponse<Report>>>({ status: "loading" });

  const loadReports = async () => {
    setState({ status: "loading" });
    try {
      const data = await fetchReports();
      setState({ status: "success", data });
    } catch {
      setState({ status: "error", message: "신고 목록을 불러오지 못했습니다." });
    }
  };

  const resolve = async (id: number) => {
    await resolveReport(id);
    loadReports();
  };

  useEffect(() => {
    loadReports();
  }, []);

  return { state, loadReports, resolve };
}
