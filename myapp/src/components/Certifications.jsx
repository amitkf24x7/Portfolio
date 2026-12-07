import certifications from "../data/certifications";
import CertificationCard from "./CertificationCard";
import SectionHeading from "./SectionHeading";

const Certifications = () => {
  return (
    <section className="py-24">
      <SectionHeading
        title="Certifications"
      />

      <div className="grid md:grid-cols-2 gap-5">
        {certifications.map((cert) => (
          <CertificationCard
            key={cert.title}
            cert={cert}
          />
        ))}
      </div>
    </section>
  );
};

export default Certifications;