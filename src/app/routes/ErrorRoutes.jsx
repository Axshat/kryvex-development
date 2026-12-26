import React from "react";
import { Route } from "react-router-dom";

const Unauthorized = React.lazy(() => import("../../features/shared/Unauthorized"));
const NotFound = React.lazy(() => import("../../features/shared/NotFound"));

export const errorRoutes = [
  <Route key="unauthorized" path="/unauthorized" element={<Unauthorized />} />,
  <Route key="not-found" path="*" element={<NotFound />} />,
];