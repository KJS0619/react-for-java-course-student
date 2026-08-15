import { useAdminUsers } from "@/hooks/useAdminUsers";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import Button from "@/components/Button";

function AdminUserListPage() {
  const { state, loadUsers, changeRole } = useAdminUsers();

  if (state.status === "loading") return <LoadingSpinner />;
  if (state.status === "error") {
    return <ErrorMessage message={state.message} onRetry={loadUsers} />;
  }

  return (
    <table>
      <tbody>
        {state.data.content.map((user) => (
          <tr key={user.id}>
            <td>{user.nickname}</td>
            <td>{user.role}</td>
            <td>
              <Button
                onClick={() => changeRole(user.id, user.role === "ADMIN" ? "USER" : "ADMIN")}
              >
                {user.role === "ADMIN" ? "일반으로 변경" : "관리자로 변경"}
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default AdminUserListPage;
