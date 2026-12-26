import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../../public/pages/Home";
import PubLayout from "../../public/Layouts/PubLayout";
import { ThemeProvider } from "../../public/components/common/ThemeContext";
import { authRoutes } from "./AuthRoutes";
import { adminRoutes } from "./AdminRoutes";
import { userRoutes } from "./UserRoutes";
import { errorRoutes } from "./ErrorRoutes";

const Impersonate = React.lazy(() => import("../../features/Impersonate"));

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<ThemeProvider><PubLayout /></ThemeProvider>}>
        <Route path="/" element={<Home />} />
      </Route>
      <Route path="/impersonate" element={<Impersonate />} />
      {authRoutes}
      {adminRoutes}
      {userRoutes}
      {errorRoutes}
    </Routes>
  );
}