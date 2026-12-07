import education from "../data/education";
import EducationCard from "./EducationCard";
import SectionHeading from "./SectionHeading";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24"
    >
      <SectionHeading
        title="Education"
      />

      {education.map((item) => (
        <EducationCard
          key={item.institution}
          education={item}
        />
      ))}
    </section>
  );
};

export default Education;