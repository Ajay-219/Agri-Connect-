
import {
  ShoppingBag,
  ShoppingCart,
  Package,
  Heart,
  IndianRupee,
  CalendarDays,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import StatCard from "../../components/dashboard/StatCard";

const buyerStats = [
  {
    id: 1,
    title: "Total Orders",
    value: "—",
    icon: ShoppingBag,
    description: "Order management integration pending",
    color: "green",
  },
  {
    id: 2,
    title: "Active Orders",
    value: "—",
    icon: Package,
    description: "Order tracking integration pending",
    color: "blue",
  },
  {
    id: 3,
    title: "Saved Products",
    value: "—",
    icon: Heart,
    description: "Saved products integration pending",
    color: "red",
  },
  {
    id: 4,
    title: "Total Spending",
    value: "—",
    icon: IndianRupee,
    description: "Purchase tracking integration pending",
    color: "purple",
  },
];

function BuyerDashboard() {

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

            Discover agricultural products, connect
            with farmers and manage your purchases.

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

        {buyerStats.map((stat) => (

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

        {/* Recent Orders */}
        <section className="xl:col-span-2 bg-brand-surface border border-brand-border rounded-2xl p-6">

          <h2 className="text-xl font-semibold">
            Recent Orders
          </h2>

          <p className="text-brand-muted text-sm mt-2">
            Track and manage your agricultural purchases.
          </p>

          <div className="min-h-64 flex flex-col items-center justify-center text-center">

            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-5">

              <Package
                size={40}
                className="text-brand-accent"
              />

            </div>

            <h3 className="text-lg font-semibold">
              Order Management
            </h3>

            <p className="text-brand-muted text-sm max-w-sm mt-3">

              Your agricultural orders will appear here
              after marketplace integration.

            </p>

            <span className="mt-4 px-4 py-2 rounded-full bg-brand-card text-brand-muted text-xs">
              Coming Soon
            </span>

          </div>

        </section>

        {/* Marketplace Overview */}
        <section className="bg-brand-surface border border-brand-border rounded-2xl p-6">

          <h2 className="text-xl font-semibold">
            Marketplace
          </h2>

          <p className="text-brand-muted text-sm mt-2">
            Discover fresh agricultural products.
          </p>

          <div className="min-h-64 flex flex-col items-center justify-center text-center">

            <ShoppingCart
              size={60}
              className="text-brand-accent mb-5"
            />

            <h3 className="text-lg font-semibold">
              Agricultural Marketplace
            </h3>

            <p className="text-brand-muted text-sm mt-3">

              Product listings and direct farmer-buyer
              trading will be implemented in Phase 6.

            </p>

          </div>

        </section>

      </div>

    </div>
  );
}

export default BuyerDashboard;
