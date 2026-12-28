import { useSelector } from "react-redux";
import { Navigate} from "react-router-dom";
import { Layout } from "../../../features/admin/layout/Layout";
import { selectAdmin, selectAdminToken } from "../../../redux/authSlice";

export default function AdminPrivateRoute() {
  const admin = useSelector(selectAdmin);
  const adminToken = useSelector(selectAdminToken);

  if (!admin?.role || !adminToken) {
    return <Navigate to="/" replace />;
  }
  return <Layout />;
}
