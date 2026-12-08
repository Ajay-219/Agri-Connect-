
import {
  Sprout,
  IndianRupee,
  Wallet,
  TrendingUp,
  CloudSun,
  CalendarDays,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import StatCard from "../../components/dashboard/StatCard";

const farmerStats = [
  {
    id: 1,
    title: "Total Crops",
    value: "—",
    icon: Sprout,
    description: "Crop management integration pending",
    color: "green",
  },
  {
    id: 2,
    title: "Total Revenue",
    value: "—",
    icon: IndianRupee,
    description: "Sales tracking integration pending",
    color: "blue",
  },
  {
    id: 3,
    title: "Total Expenses",
    value: "—",
    icon: Wallet,
    description: "Expense tracking integration pending",
    color: "orange",
  },
  {
    id: 4,
    title: "Net Profit",
    value: "—",
    icon: TrendingUp,
    description: "Profit calculation integration pending",
    color: "purple",
  },
];

function FarmerDashboard() {

  const { user } = useAuth();

  const currentDate = new Date().toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        <div>

          <h1 className="text-2xl sm:text-3xl font-bold">

            Welcome,{" "}

            <span className="text-brand-accent">
              {user.name}!
            </span>

          </h1>

          <p className="text-brand-muted mt-2 text-sm sm:text-base">

            Manage your crops, track farming activities
            and grow your agricultural business.

          </p>

        </div>

        <div className="inline-flex items-center gap-2 text-brand-muted text-sm">

          <CalendarDays
            size={18}
            className="text-brand-accent"
          />

          {currentDate}

        </div>

      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {farmerStats.map((stat) => (

          <StatCard
            key={stat.id}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            description={stat.description}
            color={stat.color}
          />

        ))}

      </div>

      {/* Dashboard Overview */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Crop Overview */}
        <section className="xl:col-span-2 bg-brand-surface border border-brand-border rounded-2xl p-6">

          <h2 className="text-xl font-semibold">
            Crop Overview
          </h2>

          <p className="text-brand-muted text-sm mt-2">
            Monitor and manage your agricultural crops.
          </p>

          <div className="min-h-64 flex flex-col items-center justify-center text-center px-4">

            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-5">

              <Sprout
                size={40}
                className="text-brand-accent"
              />

            </div>

            <h3 className="text-lg font-semibold">
              Crop Management
            </h3>

            <p className="text-brand-muted text-sm max-w-sm mt-2">

              Crop creation, growth tracking, expenses
              and sales management will be available
              in Phase 5.

            </p>

            <span className="mt-4 px-4 py-2 rounded-full bg-brand-card text-brand-muted text-xs">
              Coming Soon
            </span>

          </div>

        </section>

        {/* Weather Overview */}
        <section className="bg-brand-surface border border-brand-border rounded-2xl p-6">

          <h2 className="text-xl font-semibold">
            Weather Overview
          </h2>

          <p className="text-brand-muted text-sm mt-2">
            Local agricultural weather insights.
          </p>

          <div className="min-h-64 flex flex-col items-center justify-center text-center">

            <CloudSun
              size={65}
              className="text-yellow-400 mb-5"
            />

            <h3 className="text-lg font-semibold">
              Weather Integration
            </h3>

            <p className="text-brand-muted text-sm mt-3">

              Real-time weather forecasts will be
              integrated in Phase 8.

            </p>

          </div>

        </section>

      </div>

    </div>
  );
}

export default FarmerDashboard;
