import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">

      <h1 className="text-7xl font-bold text-green-500">
        404
      </h1>

      <p className="text-2xl mt-4">
        Page Not Found
      </p>

      <Link
        to="/"
        className="mt-6 bg-green-600 px-6 py-3 rounded-lg"
      >
        Back to Home
      </Link>

    </div>
  );
}

export default NotFound;