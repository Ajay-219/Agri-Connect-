import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";

import FarmerDashboard from "./pages/farmer/FarmerDashboard";
import BuyerDashboard from "./pages/buyer/BuyerDashboard";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>

      {/* Public Routes */}

      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route
        path="/unauthorized"
        element={<Unauthorized />}
      />

      {/* Farmer Protected Route */}

      <Route
        path="/farmer/dashboard"
        element={
          <ProtectedRoute roles={["farmer"]}>
            <FarmerDashboard />
          </ProtectedRoute>
        }
      />

      {/* Buyer Protected Route */}

      <Route
        path="/buyer/dashboard"
        element={
          <ProtectedRoute roles={["buyer"]}>
            <BuyerDashboard />
          </ProtectedRoute>
        }
      />

      {/* Not Found */}

      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;