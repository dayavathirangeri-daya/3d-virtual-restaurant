import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Rahul Sharma",
    review: "The best biryani in Hyderabad!",
  },
  {
    name: "Priya Reddy",
    review: "Amazing ambience and premium service.",
  },
  {
    name: "Arjun Kumar",
    review: "Food quality is excellent. Will visit again!",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="min-h-screen bg-black px-8 py-24">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-7xl text-center font-bold mb-20 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500"
      >
        Customer Reviews
      </motion.h1>

      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-cyan-500/20"
          >
            <div className="text-yellow-400 text-3xl mb-4">⭐⭐⭐⭐⭐</div>

            <p className="text-gray-300 text-lg mb-6">"{item.review}"</p>

            <h3 className="text-cyan-300 text-xl font-bold">- {item.name}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;