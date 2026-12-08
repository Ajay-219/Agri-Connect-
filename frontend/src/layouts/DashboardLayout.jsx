
import { useState, useEffect } from "react";

import {
  Outlet,
  useLocation,
} from "react-router-dom";

import Sidebar from "../components/dashboard/Sidebar";

import DashboardHeader from "../components/dashboard/DashboardHeader";

function DashboardLayout() {

  const [isSidebarOpen, setIsSidebarOpen] =
    useState(false);

  const location = useLocation();

  // Close Sidebar when Route Changes
  useEffect(() => {

    setIsSidebarOpen(false);

  }, [location.pathname]);

  // Close Sidebar using Escape Key
  useEffect(() => {

    const handleEscape = (event) => {

      if (event.key === "Escape") {

        setIsSidebarOpen(false);

      }

    };

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {

      document.removeEventListener(
        "keydown",
        handleEscape
      );

    };

  }, []);

  return (
    <div className="min-h-screen bg-brand-dark text-brand-text">

      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Dashboard Area */}
      <div className="min-h-screen lg:ml-64 flex flex-col">

        <DashboardHeader
          onMenuClick={() => setIsSidebarOpen(true)}
          isSidebarOpen={isSidebarOpen}
        />

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">

          <Outlet />

        </main>

      </div>

    </div>
  );
}

export default DashboardLayout;
