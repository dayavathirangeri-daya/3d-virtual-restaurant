import { motion } from "framer-motion";
import chefImage from "../assets/chef.jpeg";

const Chef = () => {
  return (
    <section className="min-h-screen bg-black flex justify-center items-center px-8">
      <div className="grid md:grid-cols-2 gap-20 items-center max-w-7xl">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-10">
            Master Chef
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed">
            Our expert chefs prepare premium quality dishes using traditional
            recipes combined with modern culinary techniques.
          </p>

          <button
            onClick={() =>
              document
                .getElementById("gallery")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="mt-10 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 font-semibold hover:scale-105 transition duration-300"
          >
            Explore Kitchen
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="overflow-hidden rounded-3xl border border-cyan-500/20"
        >
          <img
            src={chefImage}
            alt="Master Chef"
            className="w-full h-[500px] object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Chef;