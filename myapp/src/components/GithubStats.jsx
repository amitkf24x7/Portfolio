import profile from "../data/profile";

const GithubStats = () => {
  return (
    <section className="py-24">

      <h2 className="text-center text-5xl font-bold mb-12">
        GitHub Activity
      </h2>

      <div className="flex justify-center">

        <img
          src={`https://github-readme-stats.vercel.app/api?username=amitkf24x7&show_icons=true&theme=tokyonight`}
          alt="GitHub Stats"
        />

      </div>

    </section>
  );
};

export default GithubStats;