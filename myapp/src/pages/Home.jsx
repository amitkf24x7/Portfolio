import Hero from "../components/Hero";
import About from "../components/About";
import Stats from "../components/Stats";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Certifications from "../components/Certifications";
import Education from "../components/Education";
import Contact from "../components/Contact";
// import GithubStats from "../components/GithubStats";
import CompetitiveProfiles from "../components/CompetitiveProfiles";
// import SkillOrbit from "../components/SkillOrbit";
// import TechEcosystem from "../components/TechEcosystem";


const Home = () => {
  return (
    <>
      <Hero />
      <main className= "container mx-auto px-6">
      <Stats />
      <About />
      {/* <SkillOrbit /> */}
      {/* <TechEcosystem /> */}
      <Skills />
      <Experience />
      <Projects />
      {/* <GithubStats /> */}
      <CompetitiveProfiles />
      <Certifications />
      <Education />
      <Contact />
      </main>
    </>
  );
};

export default Home;