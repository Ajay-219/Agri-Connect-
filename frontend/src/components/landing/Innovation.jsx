
import {
  Sprout,
  Brain,
  ChartNoAxesCombined,
  Handshake,
  Leaf,
  ArrowRight,
  Lightbulb,
} from "lucide-react";

import innovationImage from "../../assets/images/innovation.jpg";

// Innovation Data
const innovations = [
  {
    id: 1,
    icon: Brain,
    title: "Intelligent Farming",
    description:
      "Explore AI-powered agricultural insights and intelligent crop health recommendations.",
  },
  {
    id: 2,
    icon: ChartNoAxesCombined,
    title: "Data-driven Decisions",
    description:
      "Make informed decisions through crop monitoring, expense tracking and weather insights.",
  },
  {
    id: 3,
    icon: Handshake,
    title: "Direct Market Access",
    description:
      "Connect farmers directly with buyers and reduce dependency on intermediaries.",
  },
  {
    id: 4,
    icon: Leaf,
    title: "Sustainable Agriculture",
    description:
      "Encourage efficient resource utilization and responsible agricultural practices.",
  },
];

function Innovation() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 bg-brand-surface py-20 lg:py-28 overflow-hidden"
    >

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="absolute -right-40 top-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left Section - Image */}
          <div className="relative pb-12 sm:pr-8">

            {/* Decorative Border */}
            <div
              aria-hidden="true"
              className="absolute top-5 left-5 right-3 bottom-7 border-2 border-green-500/30 rounded-3xl"
            />

            {/* Main Image */}
            <div className="relative overflow-hidden rounded-3xl">

              <img
                src={innovationImage}
                alt="Farmer using digital technology in an agricultural field"
                loading="lazy"
                decoding="async"
                className="w-full h-[380px] sm:h-[500px] lg:h-[600px] object-cover"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/50 to-transparent" />

            </div>

            {/* Floating Information Card */}
            <div className="absolute bottom-0 left-3 right-3 sm:left-auto sm:right-0 bg-brand-card border border-brand-border rounded-2xl p-5 shadow-2xl sm:max-w-xs">

              <div className="flex items-center gap-4">

                <div className="shrink-0 w-14 h-14 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center justify-center">

                  <Sprout
                    size={30}
                    className="text-brand-accent"
                  />

                </div>

                <div>

                  <h3 className="font-bold text-lg">
                    Smart Agriculture
                  </h3>

                  <p className="text-brand-muted text-sm mt-1">
                    Technology for a better tomorrow
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Right Section - Content */}
          <div>

            {/* Section Badge */}
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-6">

              <Lightbulb
                size={18}
                className="text-brand-accent"
              />

              <span className="text-brand-accent text-sm font-medium">
                Agricultural Innovation
              </span>

            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">

              Transforming Agriculture Through{" "}

              <span className="text-brand-accent">
                Technology
              </span>

            </h2>

            {/* Description */}
            <p className="text-brand-muted text-base sm:text-lg leading-relaxed mt-6">

              Agri-Connect aims to bridge the gap between
              traditional farming and modern digital solutions,
              empowering farmers and buyers to build a more
              connected, efficient and sustainable agricultural
              ecosystem.

            </p>

            {/* Innovation Features */}
            <div className="space-y-6 mt-8">

              {innovations.map((item) => {

                const Icon = item.icon;

                return (

                  <div
                    key={item.id}
                    className="group flex items-start gap-4"
                  >

                    {/* Icon */}
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center group-hover:bg-green-600 group-hover:border-green-600 transition-colors duration-300">

                      <Icon
                        size={24}
                        className="text-brand-accent group-hover:text-white transition-colors"
                      />

                    </div>

                    {/* Text */}
                    <div>

                      <h3 className="text-lg font-semibold text-brand-text">
                        {item.title}
                      </h3>

                      <p className="text-brand-muted text-sm leading-relaxed mt-1">
                        {item.description}
                      </p>

                    </div>

                  </div>

                );
              })}

            </div>

            {/* CTA Button */}
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-3 bg-brand-primary hover:bg-green-700 text-white px-6 py-4 rounded-xl font-semibold mt-10 transition-colors"
            >

              Discover Agri-Connect

              <ArrowRight size={20} />

            </a>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Innovation;
