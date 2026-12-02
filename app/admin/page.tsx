import React from "react";
import dashboardData from "./data/dashboardData.json";
import DashboardClient from "./component/dashboardClient";
import "./overview.css";

export default function AdminDashboardPage() {
    return <DashboardClient data={dashboardData} />;
}