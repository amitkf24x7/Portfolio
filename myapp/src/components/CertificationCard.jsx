const CertificationCard = ({ cert }) => {
  return (
    <div
      className="
      bg-slate-800
      p-5
      rounded-xl
      border
      border-slate-700
    "
    >
      <h3 className="text-white font-semibold">
        {cert.title}
      </h3>

      <p className="text-slate-400 mt-2">
        {cert.issuer}
      </p>
    </div>
  );
};

export default CertificationCard;