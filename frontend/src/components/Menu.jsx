import { motion } from "framer-motion";
import { useState } from "react";
import food1 from "../assets/food1.jpeg";
import food2 from "../assets/food2.jpeg";
import food3 from "../assets/food3.jpeg";
import food4 from "../assets/food4.jpeg";
import food5 from "../assets/food5.jpeg";
import food6 from "../assets/food6.jpeg";
import food7 from "../assets/food7.jpeg";
import food8 from "../assets/food8.jpeg";
import food9 from "../assets/food9.jpeg";
import food10 from "../assets/food10.jpeg";
import food11 from "../assets/food11.jpeg";
import food12 from "../assets/food12.jpeg";
import food13 from "../assets/food13.jpeg";
import food14 from "../assets/food14.jpeg";
import food15 from "../assets/food15.jpeg";
import food16 from "../assets/food16.jpeg";
import food17 from "../assets/food17.jpeg";
import food18 from "../assets/food18.jpeg";
import food19 from "../assets/food19.jpeg";
import food20 from "../assets/food20.jpeg";
import food21 from "../assets/food21.jpeg";
import food22 from "../assets/food22.jpeg";
import food23 from "../assets/food23.jpeg";
import food24 from "../assets/food24.jpeg";
import food25 from "../assets/food25.jpeg";
import food26 from "../assets/food26.jpeg";
import food27 from "../assets/food27.jpeg";
import food28 from "../assets/food28.jpeg";
import food29 from "../assets/food29.jpeg";
import food30 from "../assets/food30.jpeg";

const foods = [
  { image: food1, title: "Chicken Biryani", category: "Biryani", price: "₹249", rating: "4.8" },
  { image: food2, title: "Paneer Biryani", category: "Biryani", price: "₹219", rating: "4.7" },
  { image: food3, title: "Hyderabad Dum Biryani", category: "Biryani", price: "₹299", rating: "4.9" },
  { image: food4, title: "Chicken Fried Rice", category: "Fried Rice", price: "₹189", rating: "4.6" },
  { image: food5, title: "Mixed Fried Rice", category: "Fried Rice", price: "₹199", rating: "4.5" },
  { image: food6, title: "Veg Fried Rice", category: "Fried Rice", price: "₹159", rating: "4.4" },
  { image: food7, title: "Chicken 65", category: "Starters", price: "₹229", rating: "4.8" },
  { image: food8, title: "Paneer Tikka", category: "Starters", price: "₹199", rating: "4.7" },
  { image: food9, title: "Spring Rolls", category: "Starters", price: "₹149", rating: "4.5" },
  { image: food10, title: "Veg Sandwich", category: "Sandwich", price: "₹129", rating: "4.4" },
  { image: food11, title: "Chicken Sandwich", category: "Sandwich", price: "₹169", rating: "4.6" },
  { image: food12, title: "Club Sandwich", category: "Sandwich", price: "₹189", rating: "4.7" },
  { image: food13, title: "Veg Meals", category: "Meals", price: "₹249", rating: "4.7" },
  { image: food14, title: "Non Veg Meals", category: "Meals", price: "₹329", rating: "4.8" },
  { image: food15, title: "Special Meals", category: "Meals", price: "₹399", rating: "4.9" },
  { image: food16, title: "Butter Naan", category: "Dinner", price: "₹79", rating: "4.5" },
  { image: food17, title: "Paneer Butter Masala", category: "Dinner", price: "₹249", rating: "4.8" },
  { image: food18, title: "Tandoori Chicken", category: "Dinner", price: "₹349", rating: "4.9" },
  { image: food19, title: "Masala Tea", category: "Tea & Coffee", price: "₹49", rating: "4.5" },
  { image: food20, title: "Green Tea", category: "Tea & Coffee", price: "₹69", rating: "4.4" },
  { image: food21, title: "Cold Coffee", category: "Tea & Coffee", price: "₹119", rating: "4.7" },
  { image: food22, title: "Chocolate Ice Cream", category: "Ice Cream", price: "₹99", rating: "4.8" },
  { image: food23, title: "Vanilla Ice Cream", category: "Ice Cream", price: "₹89", rating: "4.6" },
  { image: food24, title: "Strawberry Ice Cream", category: "Ice Cream", price: "₹109", rating: "4.7" },
  { image: food25, title: "Burger", category: "Fast Food", price: "₹149", rating: "4.5" },
  { image: food26, title: "Pizza", category: "Fast Food", price: "₹299", rating: "4.9" },
  { image: food27, title: "Pasta", category: "Fast Food", price: "₹199", rating: "4.6" },
  { image: food28, title: "Momos", category: "Chinese", price: "₹129", rating: "4.4" },
  { image: food29, title: "Noodles", category: "Chinese", price: "₹179", rating: "4.5" },
  { image: food30, title: "Manchurian", category: "Chinese", price: "₹189", rating: "4.6" },
];

const categories = ["All", "Biryani", "Fried Rice", "Starters", "Sandwich", "Meals", "Dinner", "Tea & Coffee", "Ice Cream", "Fast Food", "Chinese"];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? foods : foods.filter(f => f.category === activeCategory);

  return (
    <section id="menu" className="min-h-screen bg-black px-8 py-24">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-7xl text-center font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500"
      >
        Premium Menu
      </motion.h1>

      <div className="flex flex-wrap justify-center gap-3 mb-16 max-w-5xl mx-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
              activeCategory === cat
                ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                : "border border-cyan-500/30 text-cyan-400 hover:border-cyan-400"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {filtered.map((food, index) => (
          <motion.div
            key={food.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: (index % 6) * 0.1 }}
            whileHover={{ scale: 1.05, y: -10 }}
            className="bg-gradient-to-br from-slate-900 to-black rounded-3xl overflow-hidden border border-cyan-400/20 shadow-[0_0_40px_rgba(34,211,238,0.15)]"
          >
            <img
              src={food.image}
              alt={food.title}
              className="w-full h-64 object-cover hover:scale-110 transition duration-500"
            />
            <div className="p-8">
              <p className="text-cyan-400 text-sm uppercase tracking-widest mb-2">{food.category}</p>
              <h2 className="text-2xl font-bold text-white mb-4">{food.title}</h2>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-3xl font-bold text-cyan-300">{food.price}</h3>
                <div className="bg-cyan-500/20 px-4 py-2 rounded-full text-cyan-300">⭐ {food.rating}</div>
              </div>
              <button
                onClick={() => document.getElementById("reservation")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-gradient-to-r from-cyan-500 to-blue-500 px-10 py-4 rounded-full text-white font-bold w-full hover:scale-105 transition-all duration-300"
              >
                Order Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Menu;