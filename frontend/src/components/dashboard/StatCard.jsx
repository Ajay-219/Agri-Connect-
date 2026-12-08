const colorStyles = {
  green: {
    background: "bg-green-500/10",
    text: "text-green-700 dark:text-green-400",
    border: "border-green-500/20",
  },
  blue: {
    background: "bg-blue-500/10",
    text: "text-blue-700 dark:text-blue-400",
    border: "border-blue-500/20",
  },
  orange: {
    background: "bg-orange-500/10",
    text: "text-orange-700 dark:text-orange-400",
    border: "border-orange-500/20",
  },
  purple: {
    background: "bg-purple-500/10",
    text: "text-purple-700 dark:text-purple-400",
    border: "border-purple-500/20",
  },
  red: {
    background: "bg-red-500/10",
    text: "text-red-700 dark:text-red-400",
    border: "border-red-500/20",
  },
};

function StatCard({
  title,
  value,
  icon: Icon,
  description,
  color = "green",
}) {

  const styles = colorStyles[color] || colorStyles.green;

  return (
    <article className="bg-brand-surface border border-brand-border rounded-2xl p-5 hover:border-brand-accent/40 transition-colors duration-300">

      {/* Card Header */}
      <div className="flex items-center justify-between gap-3">

        <p className="text-brand-muted text-sm font-medium">
          {title}
        </p>

        <div
          className={`w-12 h-12 rounded-xl border flex items-center justify-center ${styles.background} ${styles.border}`}
        >

          <Icon
            size={24}
            className={styles.text}
          />

        </div>

      </div>

      {/* Statistics Value */}
      <h3 className="text-3xl font-bold text-brand-text mt-4">
        {value}
      </h3>

      {/* Description */}
      <p className="text-brand-muted text-xs mt-3">
        {description}
      </p>

    </article>
  );
}

export default StatCard;
