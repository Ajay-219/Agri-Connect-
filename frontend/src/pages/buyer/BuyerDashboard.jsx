import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { LogOut, ShoppingCart } from "lucide-react";

function BuyerDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      <header className="flex flex-wrap justify-between items-center gap-4">

        <div className="flex items-center gap-3">
          <ShoppingCart className="text-green-500" size={32} />

          <h1 className="text-2xl font-bold">
            Buyer Dashboard
          </h1>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg"
        >
          <LogOut size={18} />
          Logout
        </button>

      </header>

      <div className="mt-10 bg-slate-900 border border-slate-800 p-6 rounded-xl">

        <h2 className="text-3xl font-bold text-green-500">
          Welcome, {user?.name}!
        </h2>

        <p className="text-slate-400 mt-3">
          Email: {user?.email}
        </p>

        <p className="text-slate-400 mt-2">
          Phone: {user?.phone}
        </p>

        <p className="text-slate-400 mt-2">
          Role: {user?.role}
        </p>

      </div>

    </div>
  );
}

export default BuyerDashboard;