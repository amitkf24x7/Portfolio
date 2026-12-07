const EducationCard = ({ education }) => {
  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
      <h3 className="text-xl text-white font-bold">
        {education.degree}
      </h3>

      <p className="text-sky-400 mt-2">
        {education.field}
      </p>

      <p className="text-slate-400 mt-3">
        {education.institution}
      </p>

      <p className="text-slate-500 mt-2">
        {education.duration}
      </p>

      <p className="mt-2 text-white">
        CGPA: {education.cgpa}
      </p>
    </div>
  );
};

export default EducationCard;