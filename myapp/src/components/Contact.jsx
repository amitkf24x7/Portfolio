import profile from "../data/profile";

import {
  FaGithub,
  FaEnvelope,
  FaPhone
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24"
    >
      <h2
        className="
        text-center
        text-5xl
        font-bold
        mb-12
        "
      >
        Let's Connect
      </h2>

      <div
        className="
        glass-card
        p-10
        max-w-2xl
        mx-auto
        "
      >
        <div className="space-y-5">

          <p>
            <FaEnvelope
              className="inline mr-3"
            />

            {profile.email}
          </p>

          <p>
            <FaPhone
              className="inline mr-3"
            />

            {profile.phone}
          </p>

          <a
            href={profile.github}
          >
            <FaGithub
              className="inline mr-3"
            />

            GitHub
          </a>

        </div>
      </div>
    </section>
  );
};

export default Contact;