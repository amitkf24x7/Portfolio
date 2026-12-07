import {
  SiLeetcode,
  SiCodeforces,
  SiCodechef
} from "react-icons/si";

const CompetitiveProfiles = () => {
  return (
    <section className="py-24">

      <h2 className="text-5xl text-center mb-12 font-bold">
        Competitive Programming
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        <a
          href="https://leetcode.com/u/amitkf247/"
          target="_blank"
          rel="noreferrer"
          className="glass-card text-center"
        >
          <SiLeetcode size={50} />
          <h3 className="mt-5">
            LeetCode
          </h3>
        </a>

        <a
          href="https://codeforces.com/profile/amitkf247"
          target="_blank"
          rel="noreferrer"
          className="glass-card text-center"
        >
          <SiCodeforces size={50} />
          <h3 className="mt-5">
            Codeforces
          </h3>
        </a>

        <a
          href="https://www.codechef.com/users/amitkf247"
          target="_blank"
          rel="noreferrer"
          className="glass-card text-center"
        >
          <SiCodechef size={50} />
          <h3 className="mt-5">
            CodeChef
          </h3>
        </a>

      </div>
    </section>
  );
};

export default CompetitiveProfiles;