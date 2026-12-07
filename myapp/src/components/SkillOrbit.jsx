const skills = [
  "AWS",
  "PySpark",
  "Snowflake",
  "Python",
  "SQL",
  "DBT",
];

const SkillOrbit = () => {
  return (
    <div className="orbit-wrapper">

  <div className="orbit-ring">

    <div
      className="orbit-skill"
      style={{
        top: "-20px",
        left: "140px",
      }}
    >
      AWS
    </div>

    <div
      className="orbit-skill"
      style={{
        right: "-40px",
        top: "140px",
      }}
    >
      Snowflake
    </div>

    <div
      className="orbit-skill"
      style={{
        bottom: "-20px",
        left: "140px",
      }}
    >
      PySpark
    </div>

    <div
      className="orbit-skill"
      style={{
        left: "-40px",
        top: "140px",
      }}
    >
      Python
    </div>

  </div>

  <div className="orbit-center">
    DATA
    <br />
    ENGINEER
  </div>

</div>
  );
};

export default SkillOrbit;