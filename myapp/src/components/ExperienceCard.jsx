import { FaBriefcase } from "react-icons/fa";

const ExperienceCard = ({ experience }) => {
  return (
    <div
      className="
      bg-slate-800
      border
      border-slate-700
      rounded-xl
      p-6
      "
    >
      <FaBriefcase
        className="text-sky-400 mb-4"
        size={24}
      />

      <h3 className="text-xl font-bold text-white">
        {experience.role}
      </h3>

      <p className="text-sky-400 mt-1">
        {experience.company}
      </p>

      <p className="text-slate-400 text-sm mt-2">
        {experience.duration}
      </p>

      <ul className="mt-4 space-y-2">
        {experience.points?.map((point, index) => (
          <li
            key={index}
            className="text-slate-300"
          >
            • {point}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExperienceCard;