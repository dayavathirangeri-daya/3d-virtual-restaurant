import { motion } from "framer-motion";

const FloatingButton = () => {
  return (
    <motion.a
      href="#reservation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2 }}
      whileHover={{
        scale: 1.1,
      }}
      className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-cyan-500 to-blue-500 w-16 h-16 rounded-full flex justify-center items-center text-3xl shadow-lg shadow-cyan-500/40"
    >
      🍽
    </motion.a>
  );
};

export default FloatingButton;