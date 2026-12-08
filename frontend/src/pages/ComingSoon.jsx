
import {
  Construction,
  ArrowLeft,
  Clock,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function ComingSoon({
  title,
  phase,
  icon: Icon = Construction,
}) {

  const { user } = useAuth();

  return (
    <div className="min-h-[65vh] flex items-center justify-center">

      <div className="w-full max-w-xl bg-brand-surface border border-brand-border rounded-3xl p-8 sm:p-12 text-center">

        {/* Module Icon */}
        <div className="w-24 h-24 mx-auto bg-green-500/10 border border-green-500/20 rounded-3xl flex items-center justify-center mb-7">

          <Icon
            size={45}
            className="text-brand-accent"
          />

        </div>

        {/* Module Title */}
        <h1 className="text-3xl font-bold">

          {title}

        </h1>

        <p className="text-brand-muted leading-relaxed mt-4">

          We are building this module to bring more
          functionality to your Agri-Connect workspace.
          This feature will be available in an upcoming
          development phase.

        </p>

        {/* Development Phase */}
        <div className="inline-flex items-center gap-2 bg-brand-card border border-brand-border rounded-full px-4 py-2 mt-6">

          <Clock
            size={16}
            className="text-brand-accent"
          />

          <span className="text-sm text-brand-muted">

            Planned for Phase {phase}

          </span>

        </div>

        {/* Dashboard Button */}
        <div className="mt-8">

          <Link
            to={`/${user.role}/dashboard`}
            className="inline-flex items-center justify-center gap-2 bg-brand-primary hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium transition-colors"
          >

            <ArrowLeft size={19} />

            Back to Dashboard

          </Link>

        </div>

      </div>

    </div>
  );
}

export default ComingSoon;
