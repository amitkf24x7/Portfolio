import profile from "../data/profile";

import {
  FaAws,
  FaGithub,
  FaPython
} from "react-icons/fa";

import {
  SiSnowflake,
  SiApachespark,
  SiMysql
} from "react-icons/si";

const Hero = () => {
  return (
    <section
      id="home"
      className="
      relative
      min-h-screen
      flex
      items-center
      justify-center
      overflow-hidden
      min-h-screen
      w-full
      flex-col
      px-6
      pt-28
      pb-32
      "
    >
      <div className="aurora" />

      <div className="text-center z-10">

        <span className="status-badge">
          Open To Data Engineering Opportunities
        </span>

        <h1 className="hero-title mt-8 text-5xl md:text-7xl font-extrabold text-white drop-shadow-lg">
          {profile.name}
        </h1>

        <h2 className="text-2xl text-cyan-400 mt-5 mt-6 text-xl md:text-3xl font-semibold drop-shadow-md">
          Data Engineer | AWS | Snowflake | PySpark
        </h2>

        <p className="max-w-3xl mt-8 text-base md:text-xl text-white font-medium opacity-95 leading-relaxed drop-shadow-md">
          {profile.tagline}
        </p>

        <div className="pipeline">
  <div className="dot"></div>
</div>

        <div className="logo-cloud mt-12">

          <FaAws />

          <FaPython />

          <SiSnowflake />

          <SiApachespark />

          <SiMysql />

          <FaGithub />

        </div>

        <div
          className="
          flex
          gap-4
          justify-center
          mt-12
          flex-wrap
          "
        >
          <a
            href="#projects"
            className="btn-primary"
          >
            View Projects
          </a>

          <a
            href={profile.resume}
            className="btn-secondary"
          >
            Resume
          </a>
        </div>

      </div>
    </section>
  );
};

export default Hero;