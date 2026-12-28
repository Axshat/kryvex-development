import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import {
  selectAdmin,
  selectAdminToken,
  selectUser,
  selectUserToken,
} from "../../../redux/authSlice";

export default function GuestRoute() {
  const admin = useSelector(selectAdmin);
  const adminToken = useSelector(selectAdminToken);
  const user = useSelector(selectUser);
  const userToken = useSelector(selectUserToken);

  if (admin?.role && adminToken) {
    return <Navigate to="/admin/dashboard" replace />;
  }
  if (user?.role && userToken) {
    return <Navigate to="/user/dashboard" replace />;
  }

  return <Outlet />;
}
