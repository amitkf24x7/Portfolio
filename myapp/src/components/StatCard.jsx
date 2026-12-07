const StatCard = ({ value, label }) => {
  return (
    <div
      className="
      bg-slate-800
      rounded-xl
      border
      border-slate-700
      p-6
      text-center
      "
    >
      <h3 className="text-4xl font-bold text-sky-400">
        {value}
      </h3>

      <p className="mt-2 text-slate-400">
        {label}
      </p>
    </div>
  );
};

export default StatCard;