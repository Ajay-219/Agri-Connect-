import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";

function Unauthorized() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">

      <ShieldAlert
        size={80}
        className="text-red-500 mb-6"
      />

      <h1 className="text-6xl font-bold">
        403
      </h1>

      <h2 className="text-3xl font-semibold mt-4">
        Access Denied
      </h2>

      <p className="text-gray-400 mt-4 text-center">
        You do not have permission to access this page.
      </p>

      <Link
        to="/"
        className="mt-8 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg"
      >
        Back to Home
      </Link>

    </div>
  );
}

export default Unauthorized;