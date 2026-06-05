import { motion } from "framer-motion";

import dish1 from "../assets/dish1.jpeg";
import dish2 from "../assets/dish2.jpeg";
import dish3 from "../assets/dish3.jpeg";

const dishes = [
  {
    image: dish1,
    title: "Premium Biryani",
    desc: "Luxury biryani crafted with authentic spices.",
  },
  {
    image: dish2,
    title: "Signature Desserts",
    desc: "Exclusive desserts with premium presentation.",
  },
  {
    image: dish3,
    title: "Royal Dinner Meals",
    desc: "Fine dining meals for premium experiences.",
  },
];

const Featured = () => {
  const handleExploreDish = () => {
    document.getElementById("menu")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section id="featured" className="py-24 bg-black px-8">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-7xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-20"
      >
        Featured Dishes
      </motion.h1>

      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {dishes.map((dish, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05, y: -15 }}
            className="bg-white/5 backdrop-blur-lg rounded-[40px] overflow-hidden border border-cyan-500/20"
          >
            <img
              src={dish.image}
              alt={dish.title}
              className="w-full h-64 object-cover"
            />

            <div className="p-8 text-center">
              <h2 className="text-3xl font-bold text-cyan-300 mb-4">
                {dish.title}
              </h2>

              <p className="text-gray-400 mb-6">{dish.desc}</p>

              <button
                onClick={handleExploreDish}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold"
              >
                Explore Dish
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Featured;