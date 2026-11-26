import { Navigate, Outlet } from "react-router-dom";

function readCurrentUser() {
  const storedUser =
    localStorage.getItem("currentUser") || sessionStorage.getItem("currentUser");

  if (!storedUser) return null;

  try {
    return JSON.parse(storedUser);
  } catch {
    return null;
  }
}

const AdminGuard = () => {
  const user = readCurrentUser();

  if (user?.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default AdminGuard;
