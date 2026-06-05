import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen bg-slate-950 flex justify-center items-center px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-6xl text-center"
      >
        <p className="text-cyan-400 uppercase tracking-[6px] mb-4">Our Story</p>
        <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-8">
          About Elite Flavors
        </h1>

        <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
          At Elite Flavors, we believe dining is more than a meal—it is an
          experience. Our restaurant combines authentic culinary traditions with
          modern luxury to create unforgettable moments for every guest. From
          carefully selected premium ingredients to masterfully crafted recipes,
          every dish is prepared with passion, precision, and excellence.
        </p>

        <p className="text-gray-400 text-lg md:text-xl leading-relaxed mt-6">
          Whether you are enjoying our signature biryanis, gourmet desserts, or
          exclusive dining specials, Elite Flavors offers an atmosphere of
          elegance, comfort, and world-class hospitality. Our mission is to
          deliver exceptional flavors and memorable experiences that keep our
          guests returning time and again.
        </p>
      </motion.div>
    </section>
  );
};

export default About;