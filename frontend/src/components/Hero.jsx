import { motion } from "framer-motion";
import Scene from "./Scene";

import food1 from "../assets/food1.jpeg";
import food21 from "../assets/food21.jpeg";
import food22 from "../assets/food22.jpeg";
import food25 from "../assets/food25.jpeg";
import food26 from "../assets/food26.jpeg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-black via-slate-900 to-black"
    >
      {/* Floating Food Images */}

      <motion.img
        src={food1}
        alt="Biryani"
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-20 right-20 w-40 rounded-full shadow-2xl z-20"
      />

      <motion.img
        src={food25}
        alt="Burger"
        animate={{ y: [0, -25, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-40 left-10 w-36 rounded-full shadow-2xl z-20"
      />

      <motion.img
        src={food22}
        alt="Dessert"
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute bottom-20 right-20 w-36 rounded-full shadow-2xl z-20"
      />

      <motion.img
        src={food21}
        alt="Mocktail"
        animate={{ y: [0, -25, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-20 left-10 w-36 rounded-full shadow-2xl z-20"
      />

      <motion.img
        src={food26}
        alt="Pizza"
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute left-1/2 top-10 w-32 rounded-full shadow-2xl z-20"
      />

      {/* Glow Effects */}

      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/20 blur-[120px] rounded-full"></div>

      {/* Background Scene */}

      <div className="absolute inset-0 pointer-events-none">
        <Scene />
      </div>

      {/* Overlay */}

      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}

      <div className="relative z-10 flex flex-col justify-center items-center min-h-screen text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-cyan-400 uppercase tracking-[8px] text-lg"
        >
          Luxury Dining Experience
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-500 text-5xl md:text-8xl mt-4 font-extrabold"
        >
          Elite Flavors
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="max-w-3xl mt-6 text-gray-300 text-lg md:text-2xl"
        >
          Welcome to Elite Flavors, where culinary excellence meets luxury
          dining. Experience handcrafted dishes, authentic recipes, premium
          ingredients, and unforgettable moments.
        </motion.p>

        {/* Buttons */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="flex flex-col md:flex-row gap-6 mt-10"
        >
          <motion.button
            onClick={() =>
              document.getElementById("menu")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            whileHover={{
              scale: 1.08,
              boxShadow: "0 0 25px rgb(34 211 238)",
            }}
            whileTap={{ scale: 0.9 }}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 px-10 py-4 rounded-full text-lg font-semibold"
          >
            Explore Our Menu
          </motion.button>

          <motion.button
            onClick={() =>
              document.getElementById("reservation")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            className="border border-cyan-400 px-10 py-4 rounded-full text-lg font-semibold"
          >
            Reserve Your Table
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;