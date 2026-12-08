
import {
  Sprout,
  ShoppingCart,
  CloudSun,
  Brain,
  Users,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

// Feature Data
const features = [
  {
    id: 1,
    icon: Sprout,
    title: "Crop Management",
    description:
      "Manage your crops, monitor growth stages, track farming expenses and calculate profitability from a single dashboard.",
  },
  {
    id: 2,
    icon: ShoppingCart,
    title: "Agricultural Marketplace",
    description:
      "Connect directly with farmers and buyers, discover agricultural products and create better trading opportunities.",
  },
  {
    id: 3,
    icon: CloudSun,
    title: "Weather Insights",
    description:
      "Access weather forecasts and agricultural weather insights to plan farming activities and protect your crops.",
  },
  {
    id: 4,
    icon: Brain,
    title: "Smart Farming",
    description:
      "Explore AI-powered crop health analysis, disease detection and intelligent farming recommendations.",
  },
  {
    id: 5,
    icon: Users,
    title: "Social Community",
    description:
      "Connect with fellow farmers, share experiences, exchange agricultural knowledge and build a supportive community.",
  },
  {
    id: 6,
    icon: MessageCircle,
    title: "Real-time Messaging",
    description:
      "Communicate directly with farmers and buyers through instant messaging and build stronger business relationships.",
  },
];

function Features() {
  return (
    <section
      id="features"
      className="relative scroll-mt-20 bg-brand-dark py-20 lg:py-28 overflow-hidden"
    >

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-green-500/5 rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-14">

          {/* Section Badge */}
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-5">

            <Sparkles
              size={16}
              className="text-brand-accent"
            />

            <span className="text-brand-accent text-sm font-medium">
              Explore Our Features
            </span>

          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">

            Everything You Need to{" "}

            <span className="text-brand-accent">
              Grow
            </span>

          </h2>

          {/* Description */}
          <p className="text-brand-muted text-base sm:text-lg leading-relaxed mt-5">
            Powerful tools designed to empower farmers,
            connect buyers and transform agriculture through
            modern technology.
          </p>

        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {features.map((feature) => (

            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />

          ))}

        </div>

      </div>

    </section>
  );
}

export default Features;
