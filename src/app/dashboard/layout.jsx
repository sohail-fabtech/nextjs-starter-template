import React from "react";
import DashboardLayout from "@/layouts/dashboard-layout";

export default function DashboardRootLayout({ children }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
