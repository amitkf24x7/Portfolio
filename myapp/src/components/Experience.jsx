import experiences from "../data/experience";
import ExperienceCard from "./ExperienceCard";
import SectionHeading from "./SectionHeading";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24"
    >
      <SectionHeading
        title="Experience"
        subtitle="My professional journey"
      />

      <div className="space-y-8">
        {experiences.map((item) => (
          <ExperienceCard
            key={item.company}
            experience={item}
          />
        ))}
      </div>
    </section>
  );
};

export default Experience;