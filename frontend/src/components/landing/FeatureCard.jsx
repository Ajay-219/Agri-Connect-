
import { Clock } from "lucide-react";

function FeatureCard({
  icon: Icon,
  title,
  description,
}) {
  return (
    <article className="group relative flex flex-col overflow-hidden bg-brand-surface border border-brand-border rounded-2xl p-7 hover:border-brand-accent/60 hover:-translate-y-2 hover:shadow-xl hover:shadow-green-500/5 transition-all duration-300 motion-reduce:transform-none">

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="absolute -top-12 -right-12 w-32 h-32 bg-green-500/5 rounded-full group-hover:bg-green-500/10 transition-colors duration-300"
      />

      {/* Feature Icon */}
      <div className="relative flex items-center justify-center w-14 h-14 bg-green-500/10 border border-green-500/20 rounded-xl mb-6 group-hover:bg-green-600 group-hover:border-green-600 transition-colors duration-300">

        <Icon
          size={28}
          className="text-brand-accent group-hover:text-white transition-colors"
        />

      </div>

      {/* Feature Title */}
      <h3 className="relative text-xl font-semibold text-brand-text mb-3">
        {title}
      </h3>

      {/* Feature Description */}
      <p className="relative text-brand-muted leading-relaxed mb-6">
        {description}
      </p>

      {/* Feature Status */}
      <div className="mt-auto flex items-center gap-2 text-sm text-brand-muted">

        <Clock size={15} />

        <span>Coming soon</span>

      </div>

    </article>
  );
}

export default FeatureCard;
