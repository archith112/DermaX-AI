import React from "react";
import DashboardX from "./DashboardX";
import DashboardY from "./DashboardY";

function Dashboard() {
  const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const userType = loggedUser?.type || "patient";

  return userType === "doctor" ? <DashboardY /> : <DashboardX />;
}

export default Dashboard;