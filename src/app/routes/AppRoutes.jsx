import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../../public/pages/Home";
import PubLayout from "../../public/layouts/PubLayout";
import { ThemeProvider } from "../../public/components/common/ThemeContext";
import { authRoutes } from "./AuthRoutes";
import { adminRoutes } from "./AdminRoutes";
import { userRoutes } from "./UserRoutes";
import { errorRoutes } from "./ErrorRoutes";

const Impersonate = React.lazy(() => import("../../features/Impersonate"));
const GuestRoute = React.lazy(() => import("./guards/GuestRoute"));

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<ThemeProvider><PubLayout /></ThemeProvider>}>
        <Route element={<GuestRoute />}>
          <Route path="/" element={<Home />} />
        </Route>
      </Route>
      <Route path="/impersonate" element={<Impersonate />} />
      {authRoutes}
      {adminRoutes}
      {userRoutes}
      {errorRoutes}
    </Routes>
  );
}