import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router";

import { AppProvider } from "@/app/providers/app-provider";
import { router } from "@/app/router";

import "./index.css";
import { AuthProvider } from "./features/auth";
import GlobalErrorPopup from "./components/shared/global-error-popup";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppProvider>
      <AuthProvider>
        <RouterProvider router={router} />
        <GlobalErrorPopup />
      </AuthProvider>
    </AppProvider>
  </React.StrictMode>
);