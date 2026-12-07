import profile from "../data/profile";

const Footer = () => {
  return (
    <footer className="py-10 border-t border-slate-800">
      <div className="container mx-auto text-center">

        <h3 className="text-xl font-bold text-white">
          Amit Kumar
        </h3>

        <p className="text-slate-400 mt-2">
          Data Engineer | AWS | PySpark | Snowflake
        </p>

        <p className="mt-5 text-slate-500">
          "Good data is the foundation of great decisions."
        </p>

        <div className="mt-5 text-slate-500">
          © {new Date().getFullYear()} {profile.name}
        </div>

      </div>
    </footer>
  );
};

export default Footer;