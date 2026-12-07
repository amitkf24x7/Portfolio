import skills from "../data/skills";
import SectionHeading from "./SectionHeading";
import SkillBadge from "./SkillBadge";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24"
    >
      <SectionHeading
        title="Skills"
        subtitle="Technologies I work with"
      />

      {Object.entries(skills).map(
        ([category, skillList]) => (
          <div
            key={category}
            className="mb-10"
          >
            <h3 className="text-2xl mb-5 capitalize">
              {category}
            </h3>

            <div className="flex flex-wrap gap-3">
              {skillList.map((skill) => (
                <SkillBadge
                  key={skill}
                  skill={skill}
                />
              ))}
            </div>
          </div>
        )
      )}
    </section>
  );
};

export default Skills;