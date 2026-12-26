import React from "react";
import { Route } from "react-router-dom";
import ForgotPassword from "../../features/auth/pages/ForgotPassword";

const Login = React.lazy(() => import("../../features/auth/pages/Login"));
const AdminLogin = React.lazy(() => import("../../features/auth/pages/AdminLogin"));
const Signup = React.lazy(() => import("../../features/auth/pages/Registration"));

export const authRoutes = [
  <Route key="login" path="/login" element={<Login />} />,
  <Route key="admin-login" path="/admin-login" element={<AdminLogin />} />,
  <Route key="registration" path="/registration" element={<Signup />} />,
  <Route key="reset-password" path="/reset-password/:token" element={<ForgotPassword />} />,
];