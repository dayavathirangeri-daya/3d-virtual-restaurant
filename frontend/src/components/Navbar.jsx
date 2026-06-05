import { motion } from "framer-motion";
import { useState } from "react";

const Navbar = () => {
  const [active, setActive] = useState("Home");

  const links = ["Home", "About", "Menu", "Contact"];

  const handleScroll = (section) => {
    setActive(section);

    document.getElementById(section.toLowerCase())?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/30 border-b border-cyan-500/10"
    >
      {" "}
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
        {/* Logo */}{" "}
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          Elite Flavors{" "}
        </h1>
        {/* Links */}
        <ul className="hidden md:flex gap-6 text-lg">
          {links.map((link, index) => (
            <li
              key={index}
              onClick={() => handleScroll(link)}
              className={`px-5 py-2 rounded-full transition duration-300 cursor-pointer ${
                active === link
                  ? "bg-cyan-500/20 text-cyan-300"
                  : "hover:bg-white/5"
              }`}
            >
              {link}
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;