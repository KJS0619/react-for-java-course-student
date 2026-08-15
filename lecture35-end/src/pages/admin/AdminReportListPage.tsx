import { useAdminReports } from "@/hooks/useAdminReports";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import Button from "@/components/Button";

function AdminReportListPage() {
  const { state, loadReports, resolve } = useAdminReports();

  if (state.status === "loading") return <LoadingSpinner />;
  if (state.status === "error") {
    return <ErrorMessage message={state.message} onRetry={loadReports} />;
  }

  return (
    <ul>
      {state.data.content.map((report) => (
        <li key={report.id}>
          {report.post.title} - {report.reason} - {report.status}
          {report.status === "PENDING" && <Button onClick={() => resolve(report.id)}>처리 완료</Button>}
        </li>
      ))}
    </ul>
  );
}

export default AdminReportListPage;
