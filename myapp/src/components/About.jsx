import profile from "../data/profile";
import SectionHeading from "./SectionHeading";

const About = () => {
  return (
    <section
      id="about"
      className="py-24"
    >
      <SectionHeading
        title="About Me"
        subtitle="Transforming Data Into Insights"
      />

      <div className="max-w-4xl mx-auto text-slate-300 leading-8">
        {profile.about}
      </div>
    </section>
  );
};

export default About;