import stats from "../data/stats";
import StatCard from "./StatCard";

const Stats = () => {
  return (
    <section className="py-24">

      <div
        className="
        grid
        md:grid-cols-4
        gap-6
        "
      >
        {stats.map((item) => (
          <StatCard
            key={item.label}
            value={item.value}
            label={item.label}
          />
        ))}
      </div>

    </section>
  );
};

export default Stats;