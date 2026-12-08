
import {
  Handshake,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Brain,
  Users,
  BadgeCheck,
} from "lucide-react";

// Benefits Data
const benefits = [
  {
    id: 1,
    icon: Handshake,
    title: "Direct Connectivity",
    description:
      "Build direct relationships between farmers and buyers, reducing dependency on intermediaries.",
  },
  {
    id: 2,
    icon: ShieldCheck,
    title: "Protected Access",
    description:
      "Access your account through JWT-based authentication, password hashing and role-based authorization.",
  },
  {
    id: 3,
    icon: Smartphone,
    title: "Easy to Use",
    description:
      "Enjoy a simple, intuitive and responsive interface designed for both desktop and mobile devices.",
  },
  {
    id: 4,
    icon: TrendingUp,
    title: "Better Opportunities",
    description:
      "Discover new agricultural markets and create better opportunities for buying and selling produce.",
  },
  {
    id: 5,
    icon: Brain,
    title: "Modern Technology",
    description:
      "Bring intelligent digital solutions, agricultural insights and modern technology to traditional farming.",
  },
  {
    id: 6,
    icon: Users,
    title: "Community Driven",
    description:
      "Connect with fellow farmers, exchange knowledge, share experiences and grow together.",
  },
];

// Platform Overview
const stats = [
  {
    id: 1,
    value: "2",
    label: "User Roles",
  },
  {
    id: 2,
    value: "6",
    label: "Planned Core Features",
  },
  {
    id: 3,
    value: "1",
    label: "Connected Platform",
  },
];

function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="relative scroll-mt-20 bg-brand-dark py-20 lg:py-28 overflow-hidden"
    >

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="absolute -left-40 bottom-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-14">

          {/* Section Badge */}
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-5">

            <BadgeCheck
              size={18}
              className="text-brand-accent"
            />

            <span className="text-brand-accent text-sm font-medium">
              Why Choose Us
            </span>

          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">

            Why Choose{" "}

            <span className="text-brand-accent">
              Agri-Connect?
            </span>

          </h2>

          {/* Description */}
          <p className="text-brand-muted text-base sm:text-lg leading-relaxed mt-5">

            Designed for farmers. Built for the future.
            Our vision is to create a connected agricultural
            ecosystem that empowers farmers and buyers
            through modern technology.

          </p>

        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {benefits.map((benefit) => {

            const Icon = benefit.icon;

            return (

              <article
                key={benefit.id}
                className="group flex flex-col items-center text-center bg-brand-surface border border-brand-border rounded-2xl p-8 hover:border-brand-accent/60 hover:-translate-y-2 hover:shadow-xl hover:shadow-green-500/5 transition-all duration-300 motion-reduce:transform-none"
              >

                {/* Benefit Icon */}
                <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:border-green-600 transition-colors duration-300">

                  <Icon
                    size={30}
                    className="text-brand-accent group-hover:text-white transition-colors"
                  />

                </div>

                {/* Benefit Title */}
                <h3 className="text-xl font-semibold text-brand-text mb-3">

                  {benefit.title}

                </h3>

                {/* Benefit Description */}
                <p className="text-brand-muted leading-relaxed">

                  {benefit.description}

                </p>

              </article>

            );
          })}

        </div>

        {/* Platform Overview */}
        <div className="mt-16 bg-brand-surface border border-brand-border rounded-2xl p-8 lg:p-12">

          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-brand-border">

            {stats.map((stat) => (

              <div
                key={stat.id}
                className="text-center px-4 py-6 sm:py-2"
              >

                <h3 className="text-4xl sm:text-5xl font-bold text-brand-accent">

                  {stat.value}

                </h3>

                <p className="text-brand-muted text-sm sm:text-base mt-3 font-medium">

                  {stat.label}

                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;
