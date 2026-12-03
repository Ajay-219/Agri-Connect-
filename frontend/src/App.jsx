import { useEffect, useState } from "react";
import {
  Sprout,
  CheckCircle,
  XCircle,
  LoaderCircle,
} from "lucide-react";

import api from "./services/api";

function App() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await api.get("/health");

        setStatus(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to connect to the backend"
        );
      } finally {
        setLoading(false);
      }
    };

    checkBackend();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">

      <Sprout
        size={80}
        className="text-green-500 mb-6"
      />

      <h1 className="text-5xl font-bold mb-4">
        Agri
        <span className="text-green-500">
          -Connect
        </span>
      </h1>

      <p className="text-gray-400 text-lg text-center mb-8">
        A Digital Ecosystem for Modern Agriculture
      </p>

      <div className="bg-gray-800 rounded-xl p-6 w-full max-w-md shadow-lg">

        <h2 className="text-xl font-bold mb-6">
          System Status
        </h2>

        {/* Frontend Status */}

        <div className="flex items-center justify-between mb-5">
          <span>React Frontend</span>

          <span className="flex items-center gap-2 text-green-400">
            <CheckCircle size={20} />
            Running
          </span>
        </div>

        {/* Backend Status */}

        <div className="flex items-center justify-between mb-5">
          <span>Express Backend</span>

          {loading ? (
            <LoaderCircle
              className="animate-spin text-yellow-400"
              size={20}
            />
          ) : status?.success ? (
            <span className="flex items-center gap-2 text-green-400">
              <CheckCircle size={20} />
              Connected
            </span>
          ) : (
            <span className="flex items-center gap-2 text-red-400">
              <XCircle size={20} />
              Failed
            </span>
          )}
        </div>

        {/* Database Status */}

        <div className="flex items-center justify-between">
          <span>MongoDB Atlas</span>

          {loading ? (
            <LoaderCircle
              className="animate-spin text-yellow-400"
              size={20}
            />
          ) : status?.database === "Connected" ? (
            <span className="flex items-center gap-2 text-green-400">
              <CheckCircle size={20} />
              Connected
            </span>
          ) : (
            <span className="flex items-center gap-2 text-red-400">
              <XCircle size={20} />
              Not Verified
            </span>
          )}
        </div>

        {error && (
          <p className="text-red-400 mt-5 text-sm">
            {error}
          </p>
        )}

      </div>

      {!loading &&
        status?.success &&
        status?.database === "Connected" && (
          <div className="mt-8 bg-green-600 px-6 py-3 rounded-lg font-semibold">
            Phase 1 Completed Successfully
          </div>
        )}

    </div>
  );
}

export default App;