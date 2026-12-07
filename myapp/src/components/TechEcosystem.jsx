import {
  FaAws,
  FaPython,
  FaGithub,
  FaDatabase,
} from "react-icons/fa";

import {
  SiSnowflake,
  SiApachespark,
  SiMysql,
} from "react-icons/si";

const TechEcosystem = () => {
  return (
    <section className="py-32">
      <h2 className="text-5xl text-center font-bold mb-20">
        Technology Ecosystem
      </h2>

      <div className="ecosystem-grid">

        <div className="tech-node">
          <FaAws />
          <span>AWS</span>
        </div>

        <div className="tech-node">
          <SiSnowflake />
          <span>Snowflake</span>
        </div>

        <div className="tech-node center-node">
          DATA ENGINEER
        </div>

        <div className="tech-node">
          <SiApachespark />
          <span>PySpark</span>
        </div>

        <div className="tech-node">
          <FaPython />
          <span>Python</span>
        </div>

        <div className="tech-node">
          <FaDatabase />
          <span>SQL</span>
        </div>

        <div className="tech-node">
          <SiMysql />
          <span>MySQL</span>
        </div>

        <div className="tech-node">
          <FaGithub />
          <span>GitHub</span>
        </div>

      </div>
    </section>
  );
};

export default TechEcosystem;