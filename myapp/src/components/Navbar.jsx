import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const links = [
    "About",
    "Skills",
    "Experience",
    "Projects",
    "Contact"
  ];

  return (
    <nav
      className="
      fixed
      top-0
      w-full
      z-50
      glass-nav
      "
    >
      <div
        className="
        container
        mx-auto
        px-6
        h-20
        flex
        items-center
        justify-between
        "
      >
        <a
          href="#home"
          className="
          font-bold
          text-cyan-400
          text-xl
          "
        >
          AK
        </a>

        <div className="hidden md:flex gap-8">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
            >
              {item}
            </a>
          ))}
        </div>

        <button
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
          className="md:hidden"
        >
          {menuOpen ?
            <FaTimes /> :
            <FaBars />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;