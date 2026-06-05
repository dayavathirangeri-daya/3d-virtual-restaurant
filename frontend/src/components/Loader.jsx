// import { motion } from "framer-motion";

// const Loader = () => {
//   return (
//     <motion.div
//       initial={{ opacity: 1 }}
//       animate={{ opacity: 0 }}
//       transition={{ delay: 2, duration: 1 }}
//       className="fixed inset-0 z-[9999] bg-black flex justify-center items-center pointer-events-none"
//     >
//       <motion.h1
//         initial={{ scale: 0.5 }}
//         animate={{ scale: 1 }}
//         transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
//         className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500"
//       >
//         Elite Flavors
//       </motion.h1>
//     </motion.div>
//   );
// };

// export default Loader;


import { motion } from "framer-motion";

const Loader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{
        delay: 2,
        duration: 1,
      }}
      className="fixed inset-0 z-[9999] bg-black flex justify-center items-center"
    >
      <motion.h1
        initial={{ scale: 0.5 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500"
      >
        Elite Flavors
      </motion.h1>
    </motion.div>
  );
};

export default Loader;
