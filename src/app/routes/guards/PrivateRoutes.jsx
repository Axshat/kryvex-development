import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { selectUser, selectUserToken } from "../../../redux/authSlice";
import UserLayout from "../../../features/user/layout/UserLayout";

export default function PrivateRoute() {
  const user = useSelector(selectUser);
  const userToken = useSelector(selectUserToken);

  if (!user?.role || !userToken) {
    return <Navigate to="/" replace />;
  }
  return <UserLayout />;
}
