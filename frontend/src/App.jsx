
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import FarmerDashboard from "./pages/farmer/FarmerDashboard";
import BuyerDashboard from "./pages/buyer/BuyerDashboard";

import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";
import ComingSoon from "./pages/ComingSoon";

import ProtectedRoute from "./components/ProtectedRoute";

import DashboardLayout from "./layouts/DashboardLayout";

import {
  farmerNavigation,
  buyerNavigation,
} from "./config/navigation";

function App() {

  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      {/* Farmer Protected Routes */}
      <Route
        path="/farmer"
        element={
          <ProtectedRoute roles={["farmer"]}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >

        <Route
          index
          element={<Navigate to="dashboard" replace />}
        />

        <Route
          path="dashboard"
          element={<FarmerDashboard />}
        />

        {/* Farmer Placeholder Routes */}
        {farmerNavigation
          .filter((item) => item.path !== "dashboard")
          .map((item) => (

            <Route
              key={item.path}
              path={item.path}
              element={
                <ComingSoon
                  title={item.label}
                  phase={item.phase}
                  icon={item.icon}
                />
              }
            />

          ))}

      </Route>

      {/* Buyer Protected Routes */}
      <Route
        path="/buyer"
        element={
          <ProtectedRoute roles={["buyer"]}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >

        <Route
          index
          element={<Navigate to="dashboard" replace />}
        />

        <Route
          path="dashboard"
          element={<BuyerDashboard />}
        />

        {/* Buyer Placeholder Routes */}
        {buyerNavigation
          .filter((item) => item.path !== "dashboard")
          .map((item) => (

            <Route
              key={item.path}
              path={item.path}
              element={
                <ComingSoon
                  title={item.label}
                  phase={item.phase}
                  icon={item.icon}
                />
              }
            />

          ))}

      </Route>

      {/* Error Routes */}
      <Route
        path="/unauthorized"
        element={<Unauthorized />}
      />

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
  );
}

export default App;
