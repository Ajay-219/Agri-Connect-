
import { Link } from "react-router-dom";

import {
  Sprout,
  ArrowRight,
  CheckCircle,
  LayoutDashboard,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

function CallToAction() {

  const { user, isAuthenticated, loading } = useAuth();

  const dashboardPath =
    user?.role === "farmer"
      ? "/farmer/dashboard"
      : "/buyer/dashboard";

  const highlights = [
    "Free Registration",
    "Farmer & Buyer Accounts",
    "Protected Access",
  ];

  return (
    <section
      id="get-started"
      className="relative overflow-hidden bg-linear-to-br from-green-800 via-green-900 to-emerald-950 py-20 lg:py-28 text-white"
    >

      {/* Decorative Background Circles */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-white/5 pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-green-400/10 pointer-events-none"
      />

      <div className="relative max-w-5xl mx-auto px-6 text-center">

        {/* Main Icon */}
        <div className="w-20 h-20 mx-auto mb-7 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">

          <Sprout
            size={42}
            className="text-green-200"
          />

        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">

          Ready to Transform Your{" "}

          <span className="text-green-300">
            Farming Journey?
          </span>

        </h2>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-green-100 text-base sm:text-lg leading-relaxed mt-6">

          Join Agri-Connect and be part of a smarter,
          more connected agricultural future. Discover
          a platform designed to bring farmers, buyers
          and modern technology together.

        </p>

        {/* Authentication-based Buttons */}
        {!loading && (

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-9">

            {isAuthenticated ? (

              <Link
                to={dashboardPath}
                className="inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-white hover:bg-green-100 text-green-900 font-semibold px-8 py-4 rounded-xl transition-colors"
              >

                <LayoutDashboard size={20} />

                Go to Dashboard

                <ArrowRight size={20} />

              </Link>

            ) : (

              <>

                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-white hover:bg-green-100 text-green-900 font-semibold px-8 py-4 rounded-xl transition-colors"
                >

                  Get Started

                  <ArrowRight size={20} />

                </Link>

                <Link
                  to="/login"
                  className="inline-flex items-center justify-center w-full sm:w-auto border border-white/40 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl transition-colors"
                >

                  Login

                </Link>

              </>

            )}

          </div>

        )}

        {/* Platform Highlights */}
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4 mt-10">

          {highlights.map((highlight) => (

            <div
              key={highlight}
              className="flex items-center gap-2 text-green-100 text-sm"
            >

              <CheckCircle
                size={18}
                className="text-green-300"
              />

              <span>{highlight}</span>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default CallToAction;
