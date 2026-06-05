import { motion } from "framer-motion";

const stats = [
  {
    number: "10K+",
    title: "Happy Customers",
  },
  {
    number: "50+",
    title: "Premium Dishes",
  },
  {
    number: "15+",
    title: "Professional Chefs",
  },
  {
    number: "24/7",
    title: "Online Service",
  },
];

const Stats = () => {
  return (
    <section className="py-24 bg-slate-950 px-8">
      <div className="grid md:grid-cols-4 gap-10 max-w-7xl mx-auto">
        {stats.map((item, index) => (
          <motion.div
            key={index}
            className="bg-white/5 backdrop-blur-lg border border-cyan-500/20 rounded-[30px] p-10 text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-5">
              {item.number}
            </h1>

            <p className="text-gray-300 text-lg">{item.title}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stats;